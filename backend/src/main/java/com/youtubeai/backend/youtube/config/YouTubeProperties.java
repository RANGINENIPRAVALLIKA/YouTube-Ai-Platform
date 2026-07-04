package com.youtubeai.backend.youtube.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "youtube")
public record YouTubeProperties(
        String apiKey,
        String baseUrl
) {
}
