package com.youtubeai.backend.quiz.dto;

import java.util.UUID;

public record OptionResponse(UUID id, String optionText, boolean correct) {
}
