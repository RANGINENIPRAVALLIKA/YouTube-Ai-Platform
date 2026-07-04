package com.youtubeai.backend.transcript.service;

import com.youtubeai.backend.exception.ConflictException;
import com.youtubeai.backend.exception.ResourceNotFoundException;
import com.youtubeai.backend.transcript.dto.TranscriptCreateRequest;
import com.youtubeai.backend.transcript.dto.TranscriptImportRequest;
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
import com.youtubeai.backend.youtube.service.YouTubeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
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
            throw new ConflictException("Transcript already exists for this video");
        }

        YouTubeTranscriptData transcriptData = youTubeService.getTranscript(video.getYoutubeVideoId(), request.language());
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
    @Transactional(readOnly = true)
    public TranscriptResponse getTranscript(UUID userId, UUID videoId) {
        return transcriptMapper.toResponse(findUserTranscript(userId, videoId));
    }

    @Override
    public TranscriptResponse updateTranscript(UUID userId, UUID videoId, TranscriptUpdateRequest request) {
        Transcript transcript = findUserTranscript(userId, videoId);
        transcriptMapper.updateEntity(transcript, request);
        return transcriptMapper.toResponse(transcriptRepository.save(transcript));
    }

    @Override
    public void deleteTranscript(UUID userId, UUID videoId) {
        Transcript transcript = findUserTranscript(userId, videoId);
        transcriptRepository.delete(transcript);
    }

    private Video findUserVideo(UUID userId, UUID videoId) {
        return videoRepository.findByIdAndUserId(videoId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Video not found"));
    }

    private Transcript findUserTranscript(UUID userId, UUID videoId) {
        return transcriptRepository.findByVideoIdAndVideoUserId(videoId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));
    }
}
