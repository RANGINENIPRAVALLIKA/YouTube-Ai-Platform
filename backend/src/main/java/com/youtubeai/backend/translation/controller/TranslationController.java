package com.youtubeai.backend.translation.controller;

import com.youtubeai.backend.security.user.CustomUserDetails;
import com.youtubeai.backend.translation.dto.TranslationCreateRequest;
import com.youtubeai.backend.translation.dto.TranslationGenerateRequest;
import com.youtubeai.backend.translation.dto.TranslationResponse;
import com.youtubeai.backend.translation.service.TranslationService;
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
@RequestMapping("/api/translations")
public class TranslationController {

    private final TranslationService translationService;

    @PostMapping
    public ResponseEntity<TranslationResponse> createTranslation(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody TranslationCreateRequest request
    ) {
        TranslationResponse response = translationService.createTranslation(userDetails.getId(), request);
        return ResponseEntity
                .created(URI.create("/api/translations/" + response.id()))
                .body(response);
    }

    @PostMapping("/generate")
    public ResponseEntity<TranslationResponse> generateTranslation(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody TranslationGenerateRequest request
    ) {
        TranslationResponse response = translationService.generateTranslation(userDetails.getId(), request);
        return ResponseEntity
                .created(URI.create("/api/translations/" + response.id()))
                .body(response);
    }

    @GetMapping("/{transcriptId}")
    public ResponseEntity<Page<TranslationResponse>> getTranslations(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID transcriptId,
            @RequestParam(name = "q", required = false)
            @Size(max = 120, message = "Search query must not exceed 120 characters")
            String query,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable
    ) {
        return ResponseEntity.ok(translationService.getTranslations(userDetails.getId(), transcriptId, query, pageable));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTranslation(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID id
    ) {
        translationService.deleteTranslation(userDetails.getId(), id);
    }
}
