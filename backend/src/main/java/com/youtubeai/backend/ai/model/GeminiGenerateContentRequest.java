package com.youtubeai.backend.ai.model;

import java.util.List;

public record GeminiGenerateContentRequest(List<GeminiContent> contents) {

    public static GeminiGenerateContentRequest fromPrompt(String prompt) {
        return new GeminiGenerateContentRequest(List.of(new GeminiContent(List.of(new GeminiPart(prompt)))));
    }

    public record GeminiContent(List<GeminiPart> parts) {
    }

    public record GeminiPart(String text) {
    }
}
