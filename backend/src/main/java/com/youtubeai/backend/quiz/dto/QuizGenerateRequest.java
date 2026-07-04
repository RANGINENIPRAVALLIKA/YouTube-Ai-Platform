package com.youtubeai.backend.quiz.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record QuizGenerateRequest(
        @NotNull(message = "Transcript id is required")
        UUID transcriptId,
        @Min(value = 1, message = "Question count must be at least 1")
        @Max(value = 25, message = "Question count must not exceed 25")
        int numberOfQuestions
) {
}
