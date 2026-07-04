package com.youtubeai.backend.notes.dto;

import java.time.Instant;
import java.util.UUID;

public record NoteResponse(
        UUID id,
        UUID videoId,
        UUID transcriptId,
        UUID summaryId,
        String title,
        String content,
        boolean pinned,
        Instant createdAt,
        Instant updatedAt
) {
}
