package com.youtubeai.backend.translation.dto;

import com.youtubeai.backend.translation.entity.SupportedLanguage;
import com.youtubeai.backend.translation.entity.TranslationStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record TranslationCreateRequest(
        @NotNull(message = "Transcript id is required")
        UUID transcriptId,

        @NotBlank(message = "Source language is required")
        @Size(max = 40, message = "Source language must not exceed 40 characters")
        String sourceLanguage,

        @NotNull(message = "Target language is required")
        SupportedLanguage targetLanguage,

        @NotBlank(message = "Translated text is required")
        @Size(max = 500000, message = "Translated text must not exceed 500000 characters")
        String translatedText,

        @NotBlank(message = "AI model is required")
        @Size(max = 120, message = "AI model must not exceed 120 characters")
        String aiModel,

        @NotNull(message = "Translation status is required")
        TranslationStatus translationStatus
) {
}
