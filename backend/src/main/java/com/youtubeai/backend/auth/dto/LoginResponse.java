package com.youtubeai.backend.auth.dto;

import com.youtubeai.backend.user.entity.Role;

import java.time.Instant;
import java.util.UUID;

public record LoginResponse(
        UUID userId,
        String fullName,
        String email,
        Role role,
        String tokenType,
        String accessToken,
        Instant expiresAt,
        String message
) {
}
