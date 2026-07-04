package com.youtubeai.backend.quiz.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record AnswerSubmitRequest(
        @NotNull(message = "Question id is required")
        UUID questionId,
        @Size(max = 5000, message = "Answer must not exceed 5000 characters")
        String answer
) {
}
