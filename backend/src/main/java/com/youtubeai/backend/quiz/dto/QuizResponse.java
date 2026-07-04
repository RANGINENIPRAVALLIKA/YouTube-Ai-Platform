package com.youtubeai.backend.quiz.dto;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record QuizResponse(
        UUID id,
        UUID transcriptId,
        String title,
        String aiModel,
        List<QuestionResponse> questions,
        Instant createdAt,
        Instant updatedAt
) {
}
