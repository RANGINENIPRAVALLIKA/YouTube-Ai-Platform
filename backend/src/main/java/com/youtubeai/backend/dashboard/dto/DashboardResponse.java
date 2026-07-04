package com.youtubeai.backend.dashboard.dto;

import java.util.List;

public record DashboardResponse(
        long totalVideos,
        long totalTranscripts,
        long totalSummaries,
        long totalTranslations,
        QuizStatisticsResponse quizStatistics,
        LearningProgressResponse learningProgress,
        List<RecentActivityResponse> recentActivity
) {
}
