package com.youtubeai.backend.translation.dto;

import com.youtubeai.backend.translation.entity.SupportedLanguage;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record TranslationGenerateRequest(
        @NotNull(message = "Transcript id is required")
        UUID transcriptId,
        @NotNull(message = "Target language is required")
        SupportedLanguage targetLanguage
) {
}
