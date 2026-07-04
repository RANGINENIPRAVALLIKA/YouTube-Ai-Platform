package com.youtubeai.backend.video.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public record VideoCreateRequest(
        @NotBlank(message = "YouTube URL is required")
        @Size(max = 500, message = "YouTube URL must not exceed 500 characters")
        @Pattern(
                regexp = "^(https?://)?(www\\.)?(youtube\\.com/watch\\?v=|youtu\\.be/|youtube\\.com/embed/|youtube\\.com/shorts/)[A-Za-z0-9_-]{11}.*$",
                message = "URL must be a valid YouTube video URL"
        )
        String youtubeUrl,

        @Size(max = 255, message = "Title must not exceed 255 characters")
        String title,

        @Size(max = 5000, message = "Description must not exceed 5000 characters")
        String description,

        @Size(max = 500, message = "Thumbnail URL must not exceed 500 characters")
        String thumbnailUrl,

        @Size(max = 180, message = "Channel name must not exceed 180 characters")
        String channelName,

        @Min(value = 0, message = "Duration must be zero or greater")
        Integer duration,

        @Size(max = 40, message = "Language must not exceed 40 characters")
        String language,

        @Size(max = 100, message = "Category must not exceed 100 characters")
        String category,

        Instant publishedAt
) {
}
