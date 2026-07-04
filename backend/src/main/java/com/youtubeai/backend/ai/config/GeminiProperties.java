package com.youtubeai.backend.ai.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.time.Duration;

@ConfigurationProperties(prefix = "ai.gemini")
public record GeminiProperties(
        String apiKey,
        String baseUrl,
        String model,
        Duration timeout,
        int maxRetries
) {
}
