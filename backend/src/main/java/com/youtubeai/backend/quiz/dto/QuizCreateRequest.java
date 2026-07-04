package com.youtubeai.backend.quiz.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import java.util.List;
import java.util.UUID;

public record QuizCreateRequest(
        @NotNull(message = "Transcript id is required")
        UUID transcriptId,
        @NotBlank(message = "Quiz title is required")
        @Size(max = 180, message = "Quiz title must not exceed 180 characters")
        String title,
        @Size(max = 120, message = "AI model must not exceed 120 characters")
        String aiModel,
        @NotEmpty(message = "At least one question is required")
        @Valid
        List<QuestionRequest> questions
) {
}
