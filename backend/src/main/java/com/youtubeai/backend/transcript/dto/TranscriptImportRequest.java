package com.youtubeai.backend.transcript.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record TranscriptImportRequest(
        @NotNull(message = "Video id is required")
        UUID videoId,
        @NotBlank(message = "Language is required")
        @Size(max = 40, message = "Language must not exceed 40 characters")
        String language
) {
}
