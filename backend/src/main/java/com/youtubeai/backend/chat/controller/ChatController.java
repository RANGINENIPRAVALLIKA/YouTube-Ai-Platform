package com.youtubeai.backend.chat.controller;

import com.youtubeai.backend.chat.dto.ChatMessageCreateRequest;
import com.youtubeai.backend.chat.dto.ChatMessageResponse;
import com.youtubeai.backend.chat.dto.ChatSessionCreateRequest;
import com.youtubeai.backend.chat.dto.ChatSessionResponse;
import com.youtubeai.backend.chat.service.ChatService;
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
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;

    @PostMapping("/sessions")
    public ResponseEntity<ChatSessionResponse> createSession(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody ChatSessionCreateRequest request
    ) {
        ChatSessionResponse response = chatService.createSession(userDetails.getId(), request);
        return ResponseEntity.created(URI.create("/api/chat/sessions/" + response.id())).body(response);
    }

    @GetMapping("/sessions")
    public ResponseEntity<Page<ChatSessionResponse>> getSessions(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(name = "q", required = false)
            @Size(max = 120, message = "Search query must not exceed 120 characters")
            String query,
            @PageableDefault(size = 20, sort = "updatedAt") Pageable pageable
    ) {
        return ResponseEntity.ok(chatService.getSessions(userDetails.getId(), query, pageable));
    }

    @GetMapping("/sessions/{sessionId}/messages")
    public ResponseEntity<Page<ChatMessageResponse>> getMessages(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID sessionId,
            @PageableDefault(size = 30, sort = "createdAt") Pageable pageable
    ) {
        return ResponseEntity.ok(chatService.getMessages(userDetails.getId(), sessionId, pageable));
    }

    @PostMapping("/sessions/{sessionId}/messages")
    public ResponseEntity<ChatMessageResponse> addMessage(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID sessionId,
            @Valid @RequestBody ChatMessageCreateRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(chatService.addMessage(userDetails.getId(), sessionId, request));
    }

    @DeleteMapping("/sessions/{sessionId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteSession(@AuthenticationPrincipal CustomUserDetails userDetails, @PathVariable UUID sessionId) {
        chatService.deleteSession(userDetails.getId(), sessionId);
    }
}
