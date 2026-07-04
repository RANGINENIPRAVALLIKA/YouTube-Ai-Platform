package com.youtubeai.backend.video.service;

import com.youtubeai.backend.exception.BadRequestException;
import com.youtubeai.backend.exception.ConflictException;
import com.youtubeai.backend.exception.ResourceNotFoundException;
import com.youtubeai.backend.user.entity.User;
import com.youtubeai.backend.user.repository.UserRepository;
import com.youtubeai.backend.video.dto.VideoCreateRequest;
import com.youtubeai.backend.video.dto.VideoResponse;
import com.youtubeai.backend.video.dto.VideoUpdateRequest;
import com.youtubeai.backend.video.entity.Video;
import com.youtubeai.backend.video.mapper.VideoMapper;
import com.youtubeai.backend.video.repository.VideoRepository;
import com.youtubeai.backend.youtube.dto.YouTubeVideoMetadata;
import com.youtubeai.backend.youtube.service.YouTubeService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class VideoServiceImpl implements VideoService {

    private static final int YOUTUBE_VIDEO_ID_LENGTH = 11;

    private final VideoRepository videoRepository;
    private final UserRepository userRepository;
    private final VideoMapper videoMapper;
    private final YouTubeService youTubeService;

    @Override
    public VideoResponse createVideo(UUID userId, VideoCreateRequest request) {
        User user = findUser(userId);
        String youtubeVideoId = extractYoutubeVideoId(request.youtubeUrl());

        if (videoRepository.existsByUserIdAndYoutubeVideoId(userId, youtubeVideoId)) {
            throw new ConflictException("Video is already saved");
        }

        YouTubeVideoMetadata metadata = youTubeService.getMetadata(youtubeVideoId);
        Video video = videoMapper.toEntity(request, user, youtubeVideoId);
        applyMetadata(video, metadata);
        return videoMapper.toResponse(videoRepository.save(video));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<VideoResponse> getVideos(UUID userId, Pageable pageable) {
        return videoRepository.findByUserId(userId, pageable).map(videoMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public VideoResponse getVideo(UUID userId, UUID videoId) {
        return videoMapper.toResponse(findUserVideo(userId, videoId));
    }

    @Override
    public VideoResponse updateVideo(UUID userId, UUID videoId, VideoUpdateRequest request) {
        Video video = findUserVideo(userId, videoId);
        String youtubeVideoId = video.getYoutubeVideoId();

        if (request.youtubeUrl() != null) {
            youtubeVideoId = extractYoutubeVideoId(request.youtubeUrl());
            boolean duplicateVideo = !youtubeVideoId.equals(video.getYoutubeVideoId())
                    && videoRepository.existsByUserIdAndYoutubeVideoId(userId, youtubeVideoId);

            if (duplicateVideo) {
                throw new ConflictException("Video is already saved");
            }
        }

        videoMapper.updateEntity(video, request, youtubeVideoId);
        return videoMapper.toResponse(videoRepository.save(video));
    }

    @Override
    public void deleteVideo(UUID userId, UUID videoId) {
        Video video = findUserVideo(userId, videoId);
        videoRepository.delete(video);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<VideoResponse> searchVideos(UUID userId, String query, Pageable pageable) {
        String searchQuery = query == null ? "" : query.trim();
        if (searchQuery.isBlank()) {
            return getVideos(userId, pageable);
        }
        return videoRepository.searchByUserId(userId, searchQuery, pageable).map(videoMapper::toResponse);
    }

    private User findUser(UUID userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private Video findUserVideo(UUID userId, UUID videoId) {
        return videoRepository.findByIdAndUserId(videoId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Video not found"));
    }

    private String extractYoutubeVideoId(String youtubeUrl) {
        try {
            URI uri = URI.create(normalizeUrl(youtubeUrl));
            String host = Optional.ofNullable(uri.getHost()).orElse("").toLowerCase();
            String path = Optional.ofNullable(uri.getPath()).orElse("");

            if (host.endsWith("youtu.be")) {
                return validateVideoId(path.replaceFirst("^/", ""));
            }

            if (host.endsWith("youtube.com")) {
                if (path.equals("/watch")) {
                    return validateVideoId(extractQueryParameter(uri.getRawQuery(), "v"));
                }
                if (path.startsWith("/embed/") || path.startsWith("/shorts/")) {
                    return validateVideoId(path.substring(path.lastIndexOf('/') + 1));
                }
            }
        } catch (IllegalArgumentException exception) {
            throw new BadRequestException("Invalid YouTube URL");
        }

        throw new BadRequestException("Invalid YouTube URL");
    }

    private String normalizeUrl(String youtubeUrl) {
        String normalizedUrl = youtubeUrl.trim();
        if (normalizedUrl.startsWith("http://") || normalizedUrl.startsWith("https://")) {
            return normalizedUrl;
        }
        return "https://" + normalizedUrl;
    }

    private String extractQueryParameter(String rawQuery, String parameterName) {
        if (rawQuery == null || rawQuery.isBlank()) {
            return null;
        }

        return Arrays.stream(rawQuery.split("&"))
                .map(parameter -> parameter.split("=", 2))
                .filter(parts -> parts.length == 2 && parts[0].equals(parameterName))
                .map(parts -> URLDecoder.decode(parts[1], StandardCharsets.UTF_8))
                .findFirst()
                .orElse(null);
    }

    private String validateVideoId(String videoId) {
        if (videoId == null || !videoId.matches("^[A-Za-z0-9_-]{" + YOUTUBE_VIDEO_ID_LENGTH + "}$")) {
            throw new BadRequestException("Invalid YouTube video id");
        }
        return videoId;
    }

    private void applyMetadata(Video video, YouTubeVideoMetadata metadata) {
        if (metadata == null) {
            return;
        }
        video.setTitle(resolve(video.getTitle(), metadata.title()));
        video.setDescription(resolve(video.getDescription(), metadata.description()));
        video.setThumbnailUrl(resolve(video.getThumbnailUrl(), metadata.thumbnailUrl()));
        video.setChannelName(resolve(video.getChannelName(), metadata.channelName()));
        video.setDuration(video.getDuration() == null ? metadata.duration() : video.getDuration());
        video.setLanguage(resolve(video.getLanguage(), metadata.language()));
        video.setCategory(resolve(video.getCategory(), metadata.category()));
        video.setPublishedAt(video.getPublishedAt() == null ? metadata.publishedAt() : video.getPublishedAt());
    }

    private String resolve(String currentValue, String metadataValue) {
        return currentValue == null || currentValue.isBlank() ? metadataValue : currentValue;
    }
}
