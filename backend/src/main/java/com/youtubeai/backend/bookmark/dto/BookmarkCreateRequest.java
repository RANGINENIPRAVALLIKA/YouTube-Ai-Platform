package com.youtubeai.backend.bookmark.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record BookmarkCreateRequest(
        @NotNull(message = "Video id is required")
        UUID videoId,
        UUID transcriptId,
        UUID summaryId,
        @NotNull(message = "Timestamp is required")
        @Min(value = 0, message = "Timestamp must be zero or greater")
        Integer timestampSeconds,
        @Size(max = 20000, message = "Transcript section must not exceed 20000 characters")
        String transcriptSection,
        @Size(max = 20000, message = "Summary section must not exceed 20000 characters")
        String summarySection,
        @Size(max = 20000, message = "Personal comment must not exceed 20000 characters")
        String personalComment
) {
}
