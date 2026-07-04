package com.youtubeai.backend.summary.controller;

import com.youtubeai.backend.security.user.CustomUserDetails;
import com.youtubeai.backend.summary.dto.SummaryCreateRequest;
import com.youtubeai.backend.summary.dto.SummaryGenerateRequest;
import com.youtubeai.backend.summary.dto.SummaryResponse;
import com.youtubeai.backend.summary.service.SummaryService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.UUID;

@Validated
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/summaries")
public class SummaryController {

    private final SummaryService summaryService;

    @PostMapping
    public ResponseEntity<SummaryResponse> createSummary(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody SummaryCreateRequest request
    ) {
        SummaryResponse response = summaryService.createSummary(userDetails.getId(), request);
        return ResponseEntity
                .created(URI.create("/api/summaries/" + response.id()))
                .body(response);
    }

    @PostMapping("/generate")
    public ResponseEntity<SummaryResponse> generateSummary(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody SummaryGenerateRequest request
    ) {
        SummaryResponse response = summaryService.generateSummary(userDetails.getId(), request);
        return ResponseEntity
                .created(URI.create("/api/summaries/" + response.id()))
                .body(response);
    }

    @GetMapping("/{transcriptId}")
    public ResponseEntity<Page<SummaryResponse>> getSummaries(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID transcriptId,
            @RequestParam(name = "q", required = false)
            @Size(max = 120, message = "Search query must not exceed 120 characters")
            String query,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable
    ) {
        return ResponseEntity.ok(summaryService.getSummaries(userDetails.getId(), transcriptId, query, pageable));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteSummary(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID id
    ) {
        summaryService.deleteSummary(userDetails.getId(), id);
    }
}
