package com.youtubeai.backend.transcript.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TranscriptImportRequest(
        @NotBlank(message = "Video id is required")
        @Size(max = 120, message = "Video id must not exceed 120 characters")
        String videoId,
        @NotBlank(message = "Language is required")
        @Size(max = 40, message = "Language must not exceed 40 characters")
        String language
) {
}
