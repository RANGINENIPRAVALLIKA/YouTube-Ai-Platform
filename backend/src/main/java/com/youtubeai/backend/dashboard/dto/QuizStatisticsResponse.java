package com.youtubeai.backend.dashboard.dto;

public record QuizStatisticsResponse(
        long quizzes,
        long attempts,
        double averageScorePercentage
) {
}
