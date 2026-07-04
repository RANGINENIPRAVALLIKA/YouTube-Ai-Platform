package com.youtubeai.backend.quiz.dto;

import com.youtubeai.backend.quiz.entity.QuestionType;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import java.util.List;

public record QuestionRequest(
        @NotNull(message = "Question type is required")
        QuestionType questionType,
        @NotBlank(message = "Question text is required")
        @Size(max = 10000, message = "Question text must not exceed 10000 characters")
        String questionText,
        @NotBlank(message = "Correct answer is required")
        @Size(max = 5000, message = "Correct answer must not exceed 5000 characters")
        String correctAnswer,
        @Size(max = 10000, message = "Explanation must not exceed 10000 characters")
        String explanation,
        @Min(value = 1, message = "Points must be at least 1")
        @Max(value = 100, message = "Points must not exceed 100")
        Integer points,
        @Valid
        List<OptionRequest> options
) {
}
