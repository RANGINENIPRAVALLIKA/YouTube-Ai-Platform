package com.youtubeai.backend.transcript.service;

import com.youtubeai.backend.transcript.dto.TranscriptCreateRequest;
import com.youtubeai.backend.transcript.dto.TranscriptImportRequest;
import com.youtubeai.backend.transcript.dto.TranscriptResponse;
import com.youtubeai.backend.transcript.dto.TranscriptUpdateRequest;

import java.util.UUID;

public interface TranscriptService {

    TranscriptResponse createTranscript(UUID userId, TranscriptCreateRequest request);

    TranscriptResponse importTranscript(UUID userId, TranscriptImportRequest request);

    TranscriptResponse getTranscript(UUID userId, UUID videoId);

    TranscriptResponse updateTranscript(UUID userId, UUID videoId, TranscriptUpdateRequest request);

    void deleteTranscript(UUID userId, UUID videoId);
}
