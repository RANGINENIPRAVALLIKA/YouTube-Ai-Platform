package com.youtubeai.backend.chat.dto;

import java.time.Instant;
import java.util.UUID;

public record ChatSessionResponse(
        UUID id,
        UUID transcriptId,
        String title,
        Instant createdAt,
        Instant updatedAt
) {
}
