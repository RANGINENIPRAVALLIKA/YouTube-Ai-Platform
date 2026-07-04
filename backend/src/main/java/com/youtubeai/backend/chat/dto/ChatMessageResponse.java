package com.youtubeai.backend.chat.dto;

import com.youtubeai.backend.chat.entity.ChatRole;

import java.time.Instant;
import java.util.UUID;

public record ChatMessageResponse(
        UUID id,
        ChatRole role,
        String content,
        String aiModel,
        Instant createdAt
) {
}
