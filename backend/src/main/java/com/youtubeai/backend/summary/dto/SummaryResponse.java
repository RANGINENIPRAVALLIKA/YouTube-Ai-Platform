package com.youtubeai.backend.summary.dto;

import com.youtubeai.backend.summary.entity.GenerationStatus;
import com.youtubeai.backend.summary.entity.SummaryType;

import java.time.Instant;
import java.util.UUID;

public record SummaryResponse(
        UUID id,
        UUID transcriptId,
        SummaryType summaryType,
        String summaryText,
        String aiModel,
        GenerationStatus generationStatus,
        Instant createdAt,
        Instant updatedAt
) {
}
