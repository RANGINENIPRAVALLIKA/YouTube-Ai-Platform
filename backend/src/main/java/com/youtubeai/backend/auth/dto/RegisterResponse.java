package com.youtubeai.backend.auth.dto;

import com.youtubeai.backend.user.entity.Role;

import java.time.Instant;
import java.util.UUID;

public record RegisterResponse(
        UUID userId,
        String fullName,
        String email,
        Role role,
        Instant registeredAt
) {
}
