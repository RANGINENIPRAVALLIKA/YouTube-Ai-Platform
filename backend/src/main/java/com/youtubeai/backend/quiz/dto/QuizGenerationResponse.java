package com.youtubeai.backend.quiz.dto;

public record QuizGenerationResponse(
        String aiModel,
        String generatedQuiz
) {
}
