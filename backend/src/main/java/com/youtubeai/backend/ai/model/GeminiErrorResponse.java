package com.youtubeai.backend.ai.model;

public record GeminiErrorResponse(GeminiError error) {

    public String message() {
        return error == null || error.message() == null ? "Gemini API request failed" : error.message();
    }

    public record GeminiError(int code, String message, String status) {
    }
}
