package com.youtubeai.backend.chat.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record ChatSessionCreateRequest(
        @NotNull(message = "Transcript id is required")
        UUID transcriptId,

        @Size(max = 180, message = "Title must not exceed 180 characters")
        String title
) {
}
