package com.youtubeai.backend.summary.service;

import com.youtubeai.backend.summary.dto.SummaryCreateRequest;
import com.youtubeai.backend.summary.dto.SummaryGenerateRequest;
import com.youtubeai.backend.summary.dto.SummaryResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface SummaryService {

    SummaryResponse createSummary(UUID userId, SummaryCreateRequest request);

    SummaryResponse generateSummary(UUID userId, SummaryGenerateRequest request);

    Page<SummaryResponse> getSummaries(UUID userId, UUID transcriptId, String query, Pageable pageable);

    void deleteSummary(UUID userId, UUID summaryId);
}
