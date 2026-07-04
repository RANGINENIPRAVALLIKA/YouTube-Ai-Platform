package com.youtubeai.backend.dashboard.dto;

import java.time.Instant;
import java.util.UUID;

public record RecentActivityResponse(
        String activityType,
        UUID resourceId,
        String title,
        Instant occurredAt
) {
}
