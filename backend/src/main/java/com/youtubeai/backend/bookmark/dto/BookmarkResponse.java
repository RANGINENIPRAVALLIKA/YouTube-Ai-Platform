package com.youtubeai.backend.bookmark.dto;

import java.time.Instant;
import java.util.UUID;

public record BookmarkResponse(
        UUID id,
        UUID videoId,
        UUID transcriptId,
        UUID summaryId,
        Integer timestampSeconds,
        String transcriptSection,
        String summarySection,
        String personalComment,
        Instant createdAt
) {
}
