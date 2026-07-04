package com.youtubeai.backend.ai.model;

import java.util.Map;

public record AIRequest(
        AIProvider provider,
        String model,
        String prompt,
        Map<String, Object> metadata
) {
}
