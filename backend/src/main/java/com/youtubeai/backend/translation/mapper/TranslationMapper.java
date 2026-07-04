package com.youtubeai.backend.translation.mapper;

import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.translation.dto.TranslationCreateRequest;
import com.youtubeai.backend.translation.dto.TranslationResponse;
import com.youtubeai.backend.translation.entity.Translation;
import org.springframework.stereotype.Component;

@Component
public class TranslationMapper {

    public Translation toEntity(TranslationCreateRequest request, Transcript transcript) {
        return Translation.builder()
                .transcript(transcript)
                .sourceLanguage(request.sourceLanguage())
                .targetLanguage(request.targetLanguage())
                .translatedText(request.translatedText())
                .aiModel(request.aiModel())
                .translationStatus(request.translationStatus())
                .build();
    }

    public TranslationResponse toResponse(Translation translation) {
        return new TranslationResponse(
                translation.getId(),
                translation.getTranscript().getId(),
                translation.getSourceLanguage(),
                translation.getTargetLanguage(),
                translation.getTranslatedText(),
                translation.getAiModel(),
                translation.getTranslationStatus(),
                translation.getCreatedAt(),
                translation.getUpdatedAt()
        );
    }
}
