package com.youtubeai.backend.transcript.controller;

import com.youtubeai.backend.security.user.CustomUserDetails;
import com.youtubeai.backend.transcript.dto.TranscriptCreateRequest;
import com.youtubeai.backend.transcript.dto.TranscriptImportRequest;
import com.youtubeai.backend.transcript.dto.TranscriptManualRequest;
import com.youtubeai.backend.transcript.dto.TranscriptResponse;
import com.youtubeai.backend.transcript.dto.TranscriptUpdateRequest;
import com.youtubeai.backend.transcript.service.TranscriptService;
import jakarta.validation.Valid;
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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.UUID;

@Validated
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/transcripts")
public class TranscriptController {

    private final TranscriptService transcriptService;

    @PostMapping
    public ResponseEntity<TranscriptResponse> createTranscript(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody TranscriptCreateRequest request
    ) {
        TranscriptResponse response = transcriptService.createTranscript(userDetails.getId(), request);
        return ResponseEntity
                .created(URI.create("/api/transcripts/" + response.videoId()))
                .body(response);
    }

    @PostMapping("/import")
    public ResponseEntity<TranscriptResponse> importTranscript(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody TranscriptImportRequest request
    ) {
        TranscriptResponse response = transcriptService.importTranscript(userDetails.getId(), request);
        return ResponseEntity
                .created(URI.create("/api/transcripts/" + response.videoId()))
                .body(response);
    }

    @PostMapping("/manual")
    public ResponseEntity<TranscriptResponse> saveManualTranscript(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody TranscriptManualRequest request
    ) {
        TranscriptResponse response = transcriptService.saveManualTranscript(userDetails.getId(), request);
        return ResponseEntity
                .created(URI.create("/api/transcripts/" + response.videoId()))
                .body(response);
    }

    @GetMapping
    public ResponseEntity<Page<TranscriptResponse>> listTranscripts(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable
    ) {
        return ResponseEntity.ok(transcriptService.listTranscripts(userDetails.getId(), pageable));
    }

    @GetMapping("/{videoId}")
    public ResponseEntity<TranscriptResponse> getTranscript(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable String videoId
    ) {
        return ResponseEntity.ok(transcriptService.getTranscript(userDetails.getId(), videoId));
    }

    @PutMapping("/{videoId}")
    public ResponseEntity<TranscriptResponse> updateTranscript(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable String videoId,
            @Valid @RequestBody TranscriptUpdateRequest request
    ) {
        return ResponseEntity.ok(transcriptService.updateTranscript(userDetails.getId(), videoId, request));
    }

    @DeleteMapping("/{videoId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTranscript(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable String videoId
    ) {
        transcriptService.deleteTranscript(userDetails.getId(), videoId);
    }
}
