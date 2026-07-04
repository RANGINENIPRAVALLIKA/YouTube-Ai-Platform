package com.youtubeai.backend.quiz.dto;

import com.youtubeai.backend.quiz.entity.QuestionType;

import java.util.List;
import java.util.UUID;

public record QuestionResponse(
        UUID id,
        QuestionType questionType,
        String questionText,
        String correctAnswer,
        String explanation,
        Integer points,
        List<OptionResponse> options
) {
}
