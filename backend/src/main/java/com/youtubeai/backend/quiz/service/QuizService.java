package com.youtubeai.backend.quiz.service;

import com.youtubeai.backend.quiz.dto.QuizAttemptRequest;
import com.youtubeai.backend.quiz.dto.QuizAttemptResponse;
import com.youtubeai.backend.quiz.dto.QuizCreateRequest;
import com.youtubeai.backend.quiz.dto.QuizGenerateRequest;
import com.youtubeai.backend.quiz.dto.QuizGenerationResponse;
import com.youtubeai.backend.quiz.dto.QuizResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface QuizService {

    QuizResponse createQuiz(UUID userId, QuizCreateRequest request);

    QuizGenerationResponse generateQuiz(UUID userId, QuizGenerateRequest request);

    Page<QuizResponse> getQuizzes(UUID userId, UUID transcriptId, String query, Pageable pageable);

    QuizResponse getQuiz(UUID userId, UUID quizId);

    QuizAttemptResponse submitAttempt(UUID userId, UUID quizId, QuizAttemptRequest request);

    Page<QuizAttemptResponse> getAttemptHistory(UUID userId, Pageable pageable);

    void deleteQuiz(UUID userId, UUID quizId);
}
