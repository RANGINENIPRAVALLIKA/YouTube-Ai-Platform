package com.youtubeai.backend.quiz.dto;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record QuizAttemptResponse(
        UUID id,
        UUID quizId,
        Integer score,
        Integer maxScore,
        Double percentage,
        List<AttemptAnswerResponse> answers,
        Instant createdAt
) {
}
