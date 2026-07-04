package com.youtubeai.backend.ai.model;

import java.time.Instant;

public record AIResponse(
        AIProvider provider,
        String model,
        String content,
        Instant generatedAt
) {
}
