package com.youtubeai.backend.video.controller;

import com.youtubeai.backend.security.user.CustomUserDetails;
import com.youtubeai.backend.video.dto.VideoCreateRequest;
import com.youtubeai.backend.video.dto.VideoResponse;
import com.youtubeai.backend.video.dto.VideoUpdateRequest;
import com.youtubeai.backend.video.service.VideoService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.UUID;

@Validated
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/videos")
public class VideoController {

    private final VideoService videoService;

    @PostMapping
    public ResponseEntity<VideoResponse> createVideo(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody VideoCreateRequest request
    ) {
        VideoResponse response = videoService.createVideo(userDetails.getId(), request);
        return ResponseEntity
                .created(URI.create("/api/videos/" + response.id()))
                .body(response);
    }

    @GetMapping
    public ResponseEntity<Page<VideoResponse>> getVideos(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable
    ) {
        return ResponseEntity.ok(videoService.getVideos(userDetails.getId(), pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<VideoResponse> getVideo(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID id
    ) {
        return ResponseEntity.ok(videoService.getVideo(userDetails.getId(), id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<VideoResponse> updateVideo(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID id,
            @Valid @RequestBody VideoUpdateRequest request
    ) {
        return ResponseEntity.ok(videoService.updateVideo(userDetails.getId(), id, request));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteVideo(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID id
    ) {
        videoService.deleteVideo(userDetails.getId(), id);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<VideoResponse>> searchVideos(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(name = "q", required = false)
            @Size(max = 120, message = "Search query must not exceed 120 characters")
            String query,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable
    ) {
        return ResponseEntity.ok(videoService.searchVideos(userDetails.getId(), query, pageable));
    }
}
