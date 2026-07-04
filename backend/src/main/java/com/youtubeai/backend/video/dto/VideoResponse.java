package com.youtubeai.backend.video.dto;

import java.time.Instant;
import java.util.UUID;

public record VideoResponse(
        UUID id,
        String youtubeVideoId,
        String youtubeUrl,
        String title,
        String description,
        String thumbnailUrl,
        String channelName,
        Integer duration,
        String language,
        String category,
        Instant publishedAt,
        Instant createdAt,
        Instant updatedAt
) {
}
