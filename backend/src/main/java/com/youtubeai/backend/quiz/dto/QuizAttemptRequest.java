package com.youtubeai.backend.quiz.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record QuizAttemptRequest(
        @NotEmpty(message = "At least one answer is required")
        @Valid
        List<AnswerSubmitRequest> answers
) {
}
