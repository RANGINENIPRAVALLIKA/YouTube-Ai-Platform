package com.youtubeai.backend.summary.mapper;

import com.youtubeai.backend.summary.dto.SummaryCreateRequest;
import com.youtubeai.backend.summary.dto.SummaryResponse;
import com.youtubeai.backend.summary.entity.Summary;
import com.youtubeai.backend.transcript.entity.Transcript;
import org.springframework.stereotype.Component;

@Component
public class SummaryMapper {

    public Summary toEntity(SummaryCreateRequest request, Transcript transcript) {
        return Summary.builder()
                .transcript(transcript)
                .summaryType(request.summaryType())
                .summaryText(request.summaryText())
                .aiModel(request.aiModel())
                .generationStatus(request.generationStatus())
                .build();
    }

    public SummaryResponse toResponse(Summary summary) {
        return new SummaryResponse(
                summary.getId(),
                summary.getTranscript().getId(),
                summary.getSummaryType(),
                summary.getSummaryText(),
                summary.getAiModel(),
                summary.getGenerationStatus(),
                summary.getCreatedAt(),
                summary.getUpdatedAt()
        );
    }
}
