package com.youtubeai.backend.transcript.service;

import com.youtubeai.backend.transcript.dto.TranscriptCreateRequest;
import com.youtubeai.backend.transcript.dto.TranscriptImportRequest;
import com.youtubeai.backend.transcript.dto.TranscriptManualRequest;
import com.youtubeai.backend.transcript.dto.TranscriptResponse;
import com.youtubeai.backend.transcript.dto.TranscriptUpdateRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface TranscriptService {

    TranscriptResponse createTranscript(UUID userId, TranscriptCreateRequest request);

    TranscriptResponse importTranscript(UUID userId, TranscriptImportRequest request);

    TranscriptResponse saveManualTranscript(UUID userId, TranscriptManualRequest request);

    Page<TranscriptResponse> listTranscripts(UUID userId, Pageable pageable);

    TranscriptResponse getTranscript(UUID userId, String videoId);

    TranscriptResponse updateTranscript(UUID userId, String videoId, TranscriptUpdateRequest request);

    void deleteTranscript(UUID userId, String videoId);
}
