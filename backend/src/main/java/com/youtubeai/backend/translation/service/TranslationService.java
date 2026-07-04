package com.youtubeai.backend.translation.service;

import com.youtubeai.backend.translation.dto.TranslationCreateRequest;
import com.youtubeai.backend.translation.dto.TranslationGenerateRequest;
import com.youtubeai.backend.translation.dto.TranslationResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface TranslationService {

    TranslationResponse createTranslation(UUID userId, TranslationCreateRequest request);

    TranslationResponse generateTranslation(UUID userId, TranslationGenerateRequest request);

    Page<TranslationResponse> getTranslations(UUID userId, UUID transcriptId, String query, Pageable pageable);

    void deleteTranslation(UUID userId, UUID translationId);
}
