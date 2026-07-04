package com.youtubeai.backend.quiz.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record OptionRequest(
        @NotBlank(message = "Option text is required")
        @Size(max = 2000, message = "Option text must not exceed 2000 characters")
        String optionText,
        boolean correct
) {
}
