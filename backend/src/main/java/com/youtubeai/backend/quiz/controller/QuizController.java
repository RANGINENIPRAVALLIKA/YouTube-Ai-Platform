package com.youtubeai.backend.quiz.controller;

import com.youtubeai.backend.quiz.dto.*;
import com.youtubeai.backend.quiz.service.QuizService;
import com.youtubeai.backend.security.user.CustomUserDetails;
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
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.UUID;

@Validated
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/quizzes")
public class QuizController {

    private final QuizService quizService;

    @PostMapping
    public ResponseEntity<QuizResponse> createQuiz(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody QuizCreateRequest request
    ) {
        QuizResponse response = quizService.createQuiz(userDetails.getId(), request);
        return ResponseEntity.created(URI.create("/api/quizzes/" + response.id())).body(response);
    }

    @PostMapping("/generate")
    public ResponseEntity<QuizGenerationResponse> generateQuiz(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody QuizGenerateRequest request
    ) {
        return ResponseEntity.ok(quizService.generateQuiz(userDetails.getId(), request));
    }

    @GetMapping
    public ResponseEntity<Page<QuizResponse>> getQuizzes(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(required = false) UUID transcriptId,
            @RequestParam(name = "q", required = false) @Size(max = 120) String query,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable
    ) {
        return ResponseEntity.ok(quizService.getQuizzes(userDetails.getId(), transcriptId, query, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<QuizResponse> getQuiz(@AuthenticationPrincipal CustomUserDetails userDetails, @PathVariable UUID id) {
        return ResponseEntity.ok(quizService.getQuiz(userDetails.getId(), id));
    }

    @PostMapping("/{id}/attempts")
    public ResponseEntity<QuizAttemptResponse> submitAttempt(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID id,
            @Valid @RequestBody QuizAttemptRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(quizService.submitAttempt(userDetails.getId(), id, request));
    }

    @GetMapping("/attempts")
    public ResponseEntity<Page<QuizAttemptResponse>> getAttempts(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable
    ) {
        return ResponseEntity.ok(quizService.getAttemptHistory(userDetails.getId(), pageable));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteQuiz(@AuthenticationPrincipal CustomUserDetails userDetails, @PathVariable UUID id) {
        quizService.deleteQuiz(userDetails.getId(), id);
    }
}
