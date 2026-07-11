package com.youtubeai.backend.transcript.service;

import com.youtubeai.backend.exception.BadRequestException;
import com.youtubeai.backend.exception.ConflictException;
import com.youtubeai.backend.exception.ResourceNotFoundException;
import com.youtubeai.backend.transcript.dto.TranscriptCreateRequest;
import com.youtubeai.backend.transcript.dto.TranscriptImportRequest;
import com.youtubeai.backend.transcript.dto.TranscriptManualRequest;
import com.youtubeai.backend.transcript.dto.TranscriptResponse;
import com.youtubeai.backend.transcript.dto.TranscriptUpdateRequest;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.transcript.entity.TranscriptSource;
import com.youtubeai.backend.transcript.entity.TranscriptStatus;
import com.youtubeai.backend.transcript.mapper.TranscriptMapper;
import com.youtubeai.backend.transcript.repository.TranscriptRepository;
import com.youtubeai.backend.video.entity.Video;
import com.youtubeai.backend.video.repository.VideoRepository;
import com.youtubeai.backend.youtube.dto.YouTubeTranscriptData;
import com.youtubeai.backend.youtube.client.YouTubeApiException;
import com.youtubeai.backend.youtube.service.YouTubeService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class TranscriptServiceImpl implements TranscriptService {

    private final TranscriptRepository transcriptRepository;
    private final VideoRepository videoRepository;
    private final TranscriptMapper transcriptMapper;
    private final YouTubeService youTubeService;

    @Override
    public TranscriptResponse createTranscript(UUID userId, TranscriptCreateRequest request) {
        Video video = findUserVideo(userId, request.videoId());

        if (transcriptRepository.existsByVideoId(video.getId())) {
            throw new ConflictException("Transcript already exists for this video");
        }

        Transcript transcript = transcriptMapper.toEntity(request, video);
        return transcriptMapper.toResponse(transcriptRepository.save(transcript));
    }

    @Override
    public TranscriptResponse importTranscript(UUID userId, TranscriptImportRequest request) {
        Video video = findUserVideo(userId, request.videoId());

        if (transcriptRepository.existsByVideoId(video.getId())) {
            return transcriptMapper.toResponse(findUserTranscript(userId, video.getId()));
        }

        YouTubeTranscriptData transcriptData;
        try {
            transcriptData = youTubeService.getTranscript(video.getYoutubeVideoId(), request.language());
        } catch (YouTubeApiException exception) {
            log.warn("YouTube transcript import failed for video {}", video.getYoutubeVideoId(), exception);
            if (isMissingCaptionsError(exception)) {
                throw new BadRequestException("No captions available for this YouTube video.");
            }
            throw new BadRequestException(exception.getMessage());
        }
        TranscriptCreateRequest createRequest = new TranscriptCreateRequest(
                video.getId(),
                transcriptData.language(),
                transcriptData.transcriptText(),
                TranscriptSource.YOUTUBE,
                TranscriptStatus.AVAILABLE
        );
        Transcript transcript = transcriptMapper.toEntity(createRequest, video);
        return transcriptMapper.toResponse(transcriptRepository.save(transcript));
    }

    @Override
    public TranscriptResponse saveManualTranscript(UUID userId, TranscriptManualRequest request) {
        Video video = findUserVideo(userId, request.videoId());

        if (transcriptRepository.existsByVideoId(video.getId())) {
            return transcriptMapper.toResponse(findUserTranscript(userId, video.getId()));
        }

        TranscriptCreateRequest createRequest = new TranscriptCreateRequest(
                video.getId(),
                request.language(),
                request.transcript(),
                TranscriptSource.MANUAL,
                TranscriptStatus.AVAILABLE
        );
        Transcript transcript = transcriptMapper.toEntity(createRequest, video);
        return transcriptMapper.toResponse(transcriptRepository.save(transcript));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<TranscriptResponse> listTranscripts(UUID userId, Pageable pageable) {
        return transcriptRepository.findByVideo_UserId(userId, pageable)
                .map(transcriptMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public TranscriptResponse getTranscript(UUID userId, String videoId) {
        Video video = findUserVideo(userId, videoId);
        return transcriptMapper.toResponse(findUserTranscript(userId, video.getId()));
    }

    @Override
    public TranscriptResponse updateTranscript(UUID userId, String videoId, TranscriptUpdateRequest request) {
        Video video = findUserVideo(userId, videoId);
        Transcript transcript = findUserTranscript(userId, video.getId());
        transcriptMapper.updateEntity(transcript, request);
        return transcriptMapper.toResponse(transcriptRepository.save(transcript));
    }

    @Override
    public void deleteTranscript(UUID userId, String videoId) {
        Video video = findUserVideo(userId, videoId);
        Transcript transcript = findUserTranscript(userId, video.getId());
        transcriptRepository.delete(transcript);
    }

    private Video findUserVideo(UUID userId, UUID videoId) {
        return videoRepository.findByIdAndUserId(videoId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Video not found"));
    }

    private Video findUserVideo(UUID userId, String videoIdentifier) {
        if (videoIdentifier == null || videoIdentifier.isBlank()) {
            throw new ResourceNotFoundException("Video not found");
        }

        String normalizedIdentifier = videoIdentifier.trim();
        try {
            return findUserVideo(userId, UUID.fromString(normalizedIdentifier));
        } catch (IllegalArgumentException ignored) {
            return videoRepository.findByUserIdAndYoutubeVideoId(userId, normalizedIdentifier)
                    .orElseThrow(() -> new ResourceNotFoundException("Video not found"));
        }
    }

    private Transcript findUserTranscript(UUID userId, UUID videoId) {
        return transcriptRepository.findByVideoIdAndVideoUserId(videoId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));
    }

    private boolean isMissingCaptionsError(YouTubeApiException exception) {
        String message = exception.getMessage();
        return message != null && message.toLowerCase().contains("no captions available");
    }
}
