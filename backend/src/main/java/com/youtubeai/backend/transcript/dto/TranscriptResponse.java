package com.youtubeai.backend.transcript.dto;

import com.youtubeai.backend.transcript.entity.TranscriptSource;
import com.youtubeai.backend.transcript.entity.TranscriptStatus;

import java.time.Instant;
import java.util.UUID;

public record TranscriptResponse(
        UUID id,
        UUID videoId,
        String language,
        String transcriptText,
        TranscriptSource source,
        TranscriptStatus status,
        Instant createdAt,
        Instant updatedAt
) {
}
