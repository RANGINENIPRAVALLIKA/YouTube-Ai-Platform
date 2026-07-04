package com.youtubeai.backend.transcript.dto;

import com.youtubeai.backend.transcript.entity.TranscriptSource;
import com.youtubeai.backend.transcript.entity.TranscriptStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record TranscriptCreateRequest(
        @NotNull(message = "Video id is required")
        UUID videoId,

        @NotBlank(message = "Language is required")
        @Size(max = 40, message = "Language must not exceed 40 characters")
        String language,

        @NotBlank(message = "Transcript text is required")
        @Size(max = 500000, message = "Transcript text must not exceed 500000 characters")
        String transcriptText,

        @NotNull(message = "Source is required")
        TranscriptSource source,

        @NotNull(message = "Status is required")
        TranscriptStatus status
) {
}
