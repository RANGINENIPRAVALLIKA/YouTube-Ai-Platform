package com.youtubeai.backend.summary.dto;

import com.youtubeai.backend.summary.entity.GenerationStatus;
import com.youtubeai.backend.summary.entity.SummaryType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record SummaryCreateRequest(
        @NotNull(message = "Transcript id is required")
        UUID transcriptId,

        @NotNull(message = "Summary type is required")
        SummaryType summaryType,

        @NotBlank(message = "Summary text is required")
        @Size(max = 300000, message = "Summary text must not exceed 300000 characters")
        String summaryText,

        @NotBlank(message = "AI model is required")
        @Size(max = 120, message = "AI model must not exceed 120 characters")
        String aiModel,

        @NotNull(message = "Generation status is required")
        GenerationStatus generationStatus
) {
}
