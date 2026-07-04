package com.youtubeai.backend.youtube.dto;

import java.util.List;

public record YouTubeVideosResponse(List<Item> items) {

    public record Item(String id, Snippet snippet, ContentDetails contentDetails) {
    }

    public record Snippet(
            String title,
            String description,
            Thumbnails thumbnails,
            String channelTitle,
            String defaultAudioLanguage,
            String categoryId,
            String publishedAt
    ) {
    }

    public record Thumbnails(Thumbnail medium, Thumbnail high, Thumbnail standard, Thumbnail maxres) {
    }

    public record Thumbnail(String url) {
    }

    public record ContentDetails(String duration) {
    }
}
