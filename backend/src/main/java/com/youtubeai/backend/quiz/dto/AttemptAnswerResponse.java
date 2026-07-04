package com.youtubeai.backend.quiz.dto;

import java.util.UUID;

public record AttemptAnswerResponse(
        UUID questionId,
        String submittedAnswer,
        boolean correct,
        Integer pointsAwarded
) {
}
