package com.youtubeai.backend.ai.model;

import java.util.List;
import java.util.Optional;

public record GeminiGenerateContentResponse(List<GeminiCandidate> candidates) {

    public String extractText() {
        return Optional.ofNullable(candidates)
                .flatMap(values -> values.stream().findFirst())
                .map(GeminiCandidate::content)
                .map(GeminiContent::parts)
                .flatMap(parts -> parts.stream().findFirst())
                .map(GeminiPart::text)
                .orElse("");
    }

    public record GeminiCandidate(GeminiContent content) {
    }

    public record GeminiContent(List<GeminiPart> parts) {
    }

    public record GeminiPart(String text) {
    }
}
