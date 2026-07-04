package com.youtubeai.backend.translation.service;

import com.youtubeai.backend.ai.model.AIResponse;
import com.youtubeai.backend.ai.service.AIService;
import com.youtubeai.backend.exception.ConflictException;
import com.youtubeai.backend.exception.ResourceNotFoundException;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.transcript.repository.TranscriptRepository;
import com.youtubeai.backend.translation.dto.TranslationCreateRequest;
import com.youtubeai.backend.translation.dto.TranslationGenerateRequest;
import com.youtubeai.backend.translation.dto.TranslationResponse;
import com.youtubeai.backend.translation.entity.Translation;
import com.youtubeai.backend.translation.entity.TranslationStatus;
import com.youtubeai.backend.translation.mapper.TranslationMapper;
import com.youtubeai.backend.translation.repository.TranslationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class TranslationServiceImpl implements TranslationService {

    private final TranslationRepository translationRepository;
    private final TranscriptRepository transcriptRepository;
    private final TranslationMapper translationMapper;
    private final AIService aiService;

    @Override
    public TranslationResponse createTranslation(UUID userId, TranslationCreateRequest request) {
        Transcript transcript = findUserTranscript(userId, request.transcriptId());

        if (translationRepository.existsByTranscriptIdAndTargetLanguage(transcript.getId(), request.targetLanguage())) {
            throw new ConflictException("Translation already exists for this transcript and target language");
        }

        Translation translation = translationMapper.toEntity(request, transcript);
        return translationMapper.toResponse(translationRepository.save(translation));
    }

    @Override
    public TranslationResponse generateTranslation(UUID userId, TranslationGenerateRequest request) {
        Transcript transcript = findUserTranscript(userId, request.transcriptId());

        if (translationRepository.existsByTranscriptIdAndTargetLanguage(transcript.getId(), request.targetLanguage())) {
            throw new ConflictException("Translation already exists for this transcript and target language");
        }

        AIResponse aiResponse = aiService.translateTranscript(transcript.getTranscriptText(), request.targetLanguage());
        TranslationCreateRequest createRequest = new TranslationCreateRequest(
                transcript.getId(),
                transcript.getLanguage(),
                request.targetLanguage(),
                aiResponse.content(),
                aiResponse.model(),
                TranslationStatus.COMPLETED
        );
        Translation translation = translationMapper.toEntity(createRequest, transcript);
        return translationMapper.toResponse(translationRepository.save(translation));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TranslationResponse> getTranslations(UUID userId, UUID transcriptId, String query, Pageable pageable) {
        findUserTranscript(userId, transcriptId);

        String searchQuery = query == null ? "" : query.trim();
        if (searchQuery.isBlank()) {
            return translationRepository.findByTranscriptIdAndTranscriptVideoUserId(transcriptId, userId, pageable)
                    .map(translationMapper::toResponse);
        }

        return translationRepository.searchByTranscriptIdAndUserId(transcriptId, userId, searchQuery, pageable)
                .map(translationMapper::toResponse);
    }

    @Override
    public void deleteTranslation(UUID userId, UUID translationId) {
        Translation translation = translationRepository.findByIdAndTranscriptVideoUserId(translationId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Translation not found"));
        translationRepository.delete(translation);
    }

    private Transcript findUserTranscript(UUID userId, UUID transcriptId) {
        return transcriptRepository.findByIdAndVideoUserId(transcriptId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));
    }
}
