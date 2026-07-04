package com.youtubeai.backend.translation.dto;

import com.youtubeai.backend.translation.entity.SupportedLanguage;
import com.youtubeai.backend.translation.entity.TranslationStatus;

import java.time.Instant;
import java.util.UUID;

public record TranslationResponse(
        UUID id,
        UUID transcriptId,
        String sourceLanguage,
        SupportedLanguage targetLanguage,
        String translatedText,
        String aiModel,
        TranslationStatus translationStatus,
        Instant createdAt,
        Instant updatedAt
) {
}
