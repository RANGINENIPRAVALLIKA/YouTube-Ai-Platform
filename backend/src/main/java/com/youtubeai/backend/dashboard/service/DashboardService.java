package com.youtubeai.backend.dashboard.service;

import com.youtubeai.backend.dashboard.dto.DashboardResponse;
import com.youtubeai.backend.dashboard.dto.LearningProgressUpdateRequest;

import java.util.UUID;

public interface DashboardService {

    DashboardResponse getDashboard(UUID userId);

    DashboardResponse updateProgress(UUID userId, LearningProgressUpdateRequest request);
}
