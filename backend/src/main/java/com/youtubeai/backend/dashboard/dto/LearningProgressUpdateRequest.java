package com.youtubeai.backend.dashboard.dto;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record LearningProgressUpdateRequest(
        @NotNull(message = "Video id is required")
        UUID videoId,
        boolean watched,
        boolean completed
) {
}
