package com.youtubeai.backend.quiz.mapper;

import com.youtubeai.backend.quiz.dto.*;
import com.youtubeai.backend.quiz.entity.*;
import com.youtubeai.backend.transcript.entity.Transcript;
import org.springframework.stereotype.Component;

@Component
public class QuizMapper {

    public Quiz toEntity(QuizCreateRequest request, Transcript transcript) {
        Quiz quiz = Quiz.builder()
                .transcript(transcript)
                .title(request.title())
                .aiModel(request.aiModel())
                .build();
        request.questions().forEach(questionRequest -> quiz.addQuestion(toQuestion(questionRequest)));
        return quiz;
    }

    public Question toQuestion(QuestionRequest request) {
        Question question = Question.builder()
                .questionType(request.questionType())
                .questionText(request.questionText())
                .correctAnswer(request.correctAnswer())
                .explanation(request.explanation())
                .points(request.points() == null ? 1 : request.points())
                .build();
        if (request.options() != null) {
            request.options().forEach(option -> question.addOption(Option.builder()
                    .optionText(option.optionText())
                    .correct(option.correct())
                    .build()));
        }
        return question;
    }

    public QuizResponse toResponse(Quiz quiz) {
        return new QuizResponse(
                quiz.getId(),
                quiz.getTranscript().getId(),
                quiz.getTitle(),
                quiz.getAiModel(),
                quiz.getQuestions().stream().map(this::toQuestionResponse).toList(),
                quiz.getCreatedAt(),
                quiz.getUpdatedAt()
        );
    }

    public QuestionResponse toQuestionResponse(Question question) {
        return new QuestionResponse(
                question.getId(),
                question.getQuestionType(),
                question.getQuestionText(),
                question.getCorrectAnswer(),
                question.getExplanation(),
                question.getPoints(),
                question.getOptions().stream()
                        .map(option -> new OptionResponse(option.getId(), option.getOptionText(), option.isCorrect()))
                        .toList()
        );
    }

    public QuizAttemptResponse toAttemptResponse(Attempt attempt) {
        return new QuizAttemptResponse(
                attempt.getId(),
                attempt.getQuiz().getId(),
                attempt.getScore(),
                attempt.getMaxScore(),
                attempt.getPercentage(),
                attempt.getAnswers().stream()
                        .map(answer -> new AttemptAnswerResponse(
                                answer.getQuestion().getId(),
                                answer.getSubmittedAnswer(),
                                answer.isCorrect(),
                                answer.getPointsAwarded()
                        ))
                        .toList(),
                attempt.getCreatedAt()
        );
    }
}
