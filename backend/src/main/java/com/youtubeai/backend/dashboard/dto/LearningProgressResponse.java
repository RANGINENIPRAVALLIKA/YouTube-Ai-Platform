package com.youtubeai.backend.dashboard.dto;

public record LearningProgressResponse(
        long savedVideos,
        long watchedVideos,
        long completedVideos,
        long transcripts,
        long summaries,
        long translations,
        long notesCreated,
        long bookmarkCount,
        long weeklyProgressEvents,
        double completionPercentage
) {
}
