package com.youtubeai.backend.quiz.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.youtubeai.backend.ai.model.AIResponse;
import com.youtubeai.backend.ai.service.AIService;
import com.youtubeai.backend.exception.BadRequestException;
import com.youtubeai.backend.exception.ResourceNotFoundException;
import com.youtubeai.backend.quiz.dto.*;
import com.youtubeai.backend.quiz.entity.*;
import com.youtubeai.backend.quiz.mapper.QuizMapper;
import com.youtubeai.backend.quiz.repository.AttemptRepository;
import com.youtubeai.backend.quiz.repository.QuizRepository;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.transcript.repository.TranscriptRepository;
import com.youtubeai.backend.user.entity.User;
import com.youtubeai.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class QuizServiceImpl implements QuizService {

    private final QuizRepository quizRepository;
    private final AttemptRepository attemptRepository;
    private final TranscriptRepository transcriptRepository;
    private final UserRepository userRepository;
    private final QuizMapper quizMapper;
    private final AIService aiService;
    private final ObjectMapper objectMapper;

    @Override
    public QuizResponse createQuiz(UUID userId, QuizCreateRequest request) {
        Transcript transcript = transcriptRepository.findByIdAndVideoUserId(request.transcriptId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));
        return quizMapper.toResponse(quizRepository.save(quizMapper.toEntity(request, transcript)));
    }

    @Override
    public QuizResponse generateQuiz(UUID userId, QuizGenerateRequest request) {
        Transcript transcript = transcriptRepository.findByIdAndVideoUserId(request.transcriptId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));
        AIResponse response = aiService.generateQuiz(transcript.getTranscriptText(), request.numberOfQuestions());
        String cleanedJson = cleanJsonContent(response.content());
        try {
            QuizCreateRequest createRequest = parseQuizJson(cleanedJson, transcript.getId());
            return createQuiz(userId, createRequest);
        } catch (Exception e) {
            log.error("Failed to parse or save generated quiz JSON: {}", cleanedJson, e);
            throw new BadRequestException("Failed to generate a valid quiz: " + e.getMessage());
        }
    }

    private String cleanJsonContent(String content) {
        if (content == null) {
            return "";
        }
        String clean = content.trim();
        if (clean.startsWith("```")) {
            int firstLineBreak = clean.indexOf('\n');
            if (firstLineBreak != -1) {
                clean = clean.substring(firstLineBreak + 1);
            } else {
                clean = clean.substring(3);
            }
        }
        if (clean.endsWith("```")) {
            clean = clean.substring(0, clean.length() - 3);
        }
        return clean.trim();
    }

    private QuizCreateRequest parseQuizJson(String json, UUID transcriptId) throws Exception {
        JsonNode root = objectMapper.readTree(json);
        String title = root.path("title").asText("Generated Quiz");
        JsonNode questionsNode = root.path("questions");
        List<QuestionRequest> questions = new ArrayList<>();

        for (JsonNode qNode : questionsNode) {
            String questionText = qNode.path("questionText").asText();
            String correctAnswer = qNode.path("correctAnswer").asText();
            String explanation = qNode.path("explanation").asText();
            int points = qNode.path("points").asInt(10);

            List<OptionRequest> options = new ArrayList<>();
            JsonNode optionsNode = qNode.path("options");
            for (JsonNode optNode : optionsNode) {
                String optionText = optNode.path("optionText").asText();
                boolean correct = optNode.path("correct").asBoolean();
                options.add(new OptionRequest(optionText, correct));
            }

            questions.add(new QuestionRequest(
                    QuestionType.MCQ,
                    questionText,
                    correctAnswer,
                    explanation,
                    points,
                    options
            ));
        }

        return new QuizCreateRequest(transcriptId, title, "gemini", questions);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<QuizResponse> getQuizzes(UUID userId, UUID transcriptId, String query, Pageable pageable) {
        if (transcriptId != null) {
            transcriptRepository.findByIdAndVideoUserId(transcriptId, userId)
                    .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));
            return quizRepository.findByTranscriptIdAndTranscriptVideoUserId(transcriptId, userId, pageable)
                    .map(quizMapper::toResponse);
        }
        String searchQuery = query == null ? "" : query.trim();
        if (searchQuery.isBlank()) {
            return quizRepository.searchByUserId(userId, "", pageable).map(quizMapper::toResponse);
        }
        return quizRepository.searchByUserId(userId, searchQuery, pageable).map(quizMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public QuizResponse getQuiz(UUID userId, UUID quizId) {
        return quizMapper.toResponse(findQuiz(userId, quizId));
    }

    @Override
    public QuizAttemptResponse submitAttempt(UUID userId, UUID quizId, QuizAttemptRequest request) {
        Quiz quiz = findQuiz(userId, quizId);
        User user = userRepository.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Map<UUID, AnswerSubmitRequest> submittedAnswers = request.answers().stream()
                .collect(Collectors.toMap(AnswerSubmitRequest::questionId, Function.identity(), (first, second) -> second));

        int maxScore = quiz.getQuestions().stream().mapToInt(Question::getPoints).sum();
        Attempt attempt = Attempt.builder().quiz(quiz).user(user).score(0).maxScore(maxScore).percentage(0D).build();
        int score = 0;

        for (Question question : quiz.getQuestions()) {
            AnswerSubmitRequest submitted = submittedAnswers.get(question.getId());
            if (submitted == null) {
                throw new BadRequestException("Missing answer for question " + question.getId());
            }
            boolean correct = isCorrect(question, submitted.answer());
            int points = correct ? question.getPoints() : 0;
            score += points;
            attempt.addAnswer(AttemptAnswer.builder()
                    .question(question)
                    .submittedAnswer(submitted.answer())
                    .correct(correct)
                    .pointsAwarded(points)
                    .build());
        }

        attempt.setScore(score);
        attempt.setPercentage(maxScore == 0 ? 0D : (score * 100D) / maxScore);
        return quizMapper.toAttemptResponse(attemptRepository.save(attempt));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<QuizAttemptResponse> getAttemptHistory(UUID userId, Pageable pageable) {
        return attemptRepository.findByUserId(userId, pageable).map(quizMapper::toAttemptResponse);
    }

    @Override
    public void deleteQuiz(UUID userId, UUID quizId) {
        quizRepository.delete(findQuiz(userId, quizId));
    }

    private Quiz findQuiz(UUID userId, UUID quizId) {
        return quizRepository.findByIdAndTranscriptVideoUserId(quizId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found"));
    }

    private boolean isCorrect(Question question, String answer) {
        String submitted = normalize(answer);
        String expected = normalize(question.getCorrectAnswer());
        if (question.getQuestionType() == QuestionType.SHORT_ANSWER) {
            return submitted.contains(expected) || expected.contains(submitted);
        }
        return submitted.equals(expected);
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim().toLowerCase();
    }
}
