package com.youtubeai.backend.notes.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record NoteCreateRequest(
        UUID videoId,
        UUID transcriptId,
        UUID summaryId,
        @NotBlank(message = "Title is required")
        @Size(max = 180, message = "Title must not exceed 180 characters")
        String title,
        @NotBlank(message = "Content is required")
        @Size(max = 200000, message = "Content must not exceed 200000 characters")
        String content,
        boolean pinned
) {
}
