package com.youtubeai.backend.dashboard.controller;

import com.youtubeai.backend.dashboard.dto.DashboardResponse;
import com.youtubeai.backend.dashboard.dto.LearningProgressUpdateRequest;
import com.youtubeai.backend.dashboard.service.DashboardService;
import com.youtubeai.backend.security.user.CustomUserDetails;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboard(@AuthenticationPrincipal CustomUserDetails userDetails) {
        return ResponseEntity.ok(dashboardService.getDashboard(userDetails.getId()));
    }

    @PostMapping("/progress")
    public ResponseEntity<DashboardResponse> updateProgress(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody LearningProgressUpdateRequest request
    ) {
        return ResponseEntity.ok(dashboardService.updateProgress(userDetails.getId(), request));
    }
}
