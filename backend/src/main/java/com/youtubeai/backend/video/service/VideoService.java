package com.youtubeai.backend.video.service;

import com.youtubeai.backend.video.dto.VideoCreateRequest;
import com.youtubeai.backend.video.dto.VideoResponse;
import com.youtubeai.backend.video.dto.VideoUpdateRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface VideoService {

    VideoResponse createVideo(UUID userId, VideoCreateRequest request);

    Page<VideoResponse> getVideos(UUID userId, Pageable pageable);

    VideoResponse getVideo(UUID userId, UUID videoId);

    VideoResponse updateVideo(UUID userId, UUID videoId, VideoUpdateRequest request);

    void deleteVideo(UUID userId, UUID videoId);

    Page<VideoResponse> searchVideos(UUID userId, String query, Pageable pageable);
}
