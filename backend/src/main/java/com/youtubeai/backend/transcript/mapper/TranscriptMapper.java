package com.youtubeai.backend.transcript.mapper;

import com.youtubeai.backend.transcript.dto.TranscriptCreateRequest;
import com.youtubeai.backend.transcript.dto.TranscriptResponse;
import com.youtubeai.backend.transcript.dto.TranscriptUpdateRequest;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.video.entity.Video;
import org.springframework.stereotype.Component;

@Component
public class TranscriptMapper {

    public Transcript toEntity(TranscriptCreateRequest request, Video video) {
        return Transcript.builder()
                .video(video)
                .language(request.language())
                .transcriptText(request.transcriptText())
                .source(request.source())
                .status(request.status())
                .build();
    }

    public void updateEntity(Transcript transcript, TranscriptUpdateRequest request) {
        transcript.setLanguage(request.language());
        transcript.setTranscriptText(request.transcriptText());
        transcript.setSource(request.source());
        transcript.setStatus(request.status());
    }

    public TranscriptResponse toResponse(Transcript transcript) {
        return new TranscriptResponse(
                transcript.getId(),
                transcript.getVideo().getId(),
                transcript.getLanguage(),
                transcript.getTranscriptText(),
                transcript.getSource(),
                transcript.getStatus(),
                transcript.getCreatedAt(),
                transcript.getUpdatedAt()
        );
    }
}
