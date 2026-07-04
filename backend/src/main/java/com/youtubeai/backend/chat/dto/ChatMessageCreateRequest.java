package com.youtubeai.backend.chat.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChatMessageCreateRequest(
        @NotBlank(message = "Message is required")
        @Size(max = 20000, message = "Message must not exceed 20000 characters")
        String message
) {
}
