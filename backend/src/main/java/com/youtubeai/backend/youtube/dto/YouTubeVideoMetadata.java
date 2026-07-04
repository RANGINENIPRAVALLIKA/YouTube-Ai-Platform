package com.youtubeai.backend.youtube.dto;

import java.time.Instant;

public record YouTubeVideoMetadata(
        String youtubeVideoId,
        String title,
        String description,
        String thumbnailUrl,
        String channelName,
        Integer duration,
        String language,
        String category,
        Instant publishedAt
) {
}
