package com.youtubeai.backend.summary.dto;

import com.youtubeai.backend.summary.entity.SummaryType;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record SummaryGenerateRequest(
        @NotNull(message = "Transcript id is required")
        UUID transcriptId,
        @NotNull(message = "Summary type is required")
        SummaryType summaryType
) {
}
