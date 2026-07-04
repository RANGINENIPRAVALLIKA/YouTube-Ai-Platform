package com.youtubeai.backend.youtube.dto;

public record YouTubeTranscriptData(
        String youtubeVideoId,
        String language,
        String transcriptText
) {
}
