package com.youtubeai.backend.summary.service;

import com.youtubeai.backend.ai.model.AIResponse;
import com.youtubeai.backend.ai.service.AIService;
import com.youtubeai.backend.exception.ConflictException;
import com.youtubeai.backend.exception.ResourceNotFoundException;
import com.youtubeai.backend.summary.dto.SummaryCreateRequest;
import com.youtubeai.backend.summary.dto.SummaryGenerateRequest;
import com.youtubeai.backend.summary.dto.SummaryResponse;
import com.youtubeai.backend.summary.entity.GenerationStatus;
import com.youtubeai.backend.summary.entity.Summary;
import com.youtubeai.backend.summary.mapper.SummaryMapper;
import com.youtubeai.backend.summary.repository.SummaryRepository;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.transcript.repository.TranscriptRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class SummaryServiceImpl implements SummaryService {

    private final SummaryRepository summaryRepository;
    private final TranscriptRepository transcriptRepository;
    private final SummaryMapper summaryMapper;
    private final AIService aiService;

    @Override
    public SummaryResponse createSummary(UUID userId, SummaryCreateRequest request) {
        Transcript transcript = findUserTranscript(userId, request.transcriptId());

        if (summaryRepository.existsByTranscriptIdAndSummaryType(transcript.getId(), request.summaryType())) {
            throw new ConflictException("Summary already exists for this transcript and type");
        }

        Summary summary = summaryMapper.toEntity(request, transcript);
        return summaryMapper.toResponse(summaryRepository.save(summary));
    }

    @Override
    public SummaryResponse generateSummary(UUID userId, SummaryGenerateRequest request) {
        Transcript transcript = findUserTranscript(userId, request.transcriptId());

        if (summaryRepository.existsByTranscriptIdAndSummaryType(transcript.getId(), request.summaryType())) {
            throw new ConflictException("Summary already exists for this transcript and type");
        }

        AIResponse aiResponse = aiService.generateSummary(transcript.getTranscriptText(), request.summaryType());
        SummaryCreateRequest createRequest = new SummaryCreateRequest(
                transcript.getId(),
                request.summaryType(),
                aiResponse.content(),
                aiResponse.model(),
                GenerationStatus.COMPLETED
        );
        Summary summary = summaryMapper.toEntity(createRequest, transcript);
        return summaryMapper.toResponse(summaryRepository.save(summary));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<SummaryResponse> getSummaries(UUID userId, UUID transcriptId, String query, Pageable pageable) {
        findUserTranscript(userId, transcriptId);

        String searchQuery = query == null ? "" : query.trim();
        if (searchQuery.isBlank()) {
            return summaryRepository.findByTranscriptIdAndTranscriptVideoUserId(transcriptId, userId, pageable)
                    .map(summaryMapper::toResponse);
        }

        return summaryRepository.searchByTranscriptIdAndUserId(transcriptId, userId, searchQuery, pageable)
                .map(summaryMapper::toResponse);
    }

    @Override
    public void deleteSummary(UUID userId, UUID summaryId) {
        Summary summary = summaryRepository.findByIdAndTranscriptVideoUserId(summaryId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Summary not found"));
        summaryRepository.delete(summary);
    }

    private Transcript findUserTranscript(UUID userId, UUID transcriptId) {
        return transcriptRepository.findByIdAndVideoUserId(transcriptId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));
    }
}
