package com.youtubeai.backend.video.mapper;

import com.youtubeai.backend.user.entity.User;
import com.youtubeai.backend.video.dto.VideoCreateRequest;
import com.youtubeai.backend.video.dto.VideoResponse;
import com.youtubeai.backend.video.dto.VideoUpdateRequest;
import com.youtubeai.backend.video.entity.Video;
import org.springframework.stereotype.Component;

@Component
public class VideoMapper {

    private static final String UNTITLED_VIDEO = "Untitled YouTube Video";

    public Video toEntity(VideoCreateRequest request, User user, String youtubeVideoId) {
        return Video.builder()
                .user(user)
                .youtubeVideoId(youtubeVideoId)
                .youtubeUrl(request.youtubeUrl())
                .title(resolveTitle(request.title(), youtubeVideoId))
                .description(request.description())
                .thumbnailUrl(request.thumbnailUrl())
                .channelName(request.channelName())
                .duration(request.duration())
                .language(request.language())
                .category(request.category())
                .publishedAt(request.publishedAt())
                .build();
    }

    public void updateEntity(Video video, VideoUpdateRequest request, String youtubeVideoId) {
        if (request.youtubeUrl() != null) {
            video.setYoutubeUrl(request.youtubeUrl());
            video.setYoutubeVideoId(youtubeVideoId);
        }
        if (request.title() != null) {
            video.setTitle(resolveTitle(request.title(), video.getYoutubeVideoId()));
        }
        if (request.description() != null) {
            video.setDescription(request.description());
        }
        if (request.thumbnailUrl() != null) {
            video.setThumbnailUrl(request.thumbnailUrl());
        }
        if (request.channelName() != null) {
            video.setChannelName(request.channelName());
        }
        if (request.duration() != null) {
            video.setDuration(request.duration());
        }
        if (request.language() != null) {
            video.setLanguage(request.language());
        }
        if (request.category() != null) {
            video.setCategory(request.category());
        }
        if (request.publishedAt() != null) {
            video.setPublishedAt(request.publishedAt());
        }
    }

    public VideoResponse toResponse(Video video) {
        return new VideoResponse(
                video.getId(),
                video.getYoutubeVideoId(),
                video.getYoutubeUrl(),
                video.getTitle(),
                video.getDescription(),
                video.getThumbnailUrl(),
                video.getChannelName(),
                video.getDuration(),
                video.getLanguage(),
                video.getCategory(),
                video.getPublishedAt(),
                video.getCreatedAt(),
                video.getUpdatedAt()
        );
    }

    private String resolveTitle(String title, String youtubeVideoId) {
        if (title != null && !title.isBlank()) {
            return title;
        }
        return UNTITLED_VIDEO + " " + youtubeVideoId;
    }
}
