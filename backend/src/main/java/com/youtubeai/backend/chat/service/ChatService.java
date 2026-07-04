package com.youtubeai.backend.chat.service;

import com.youtubeai.backend.chat.dto.ChatMessageCreateRequest;
import com.youtubeai.backend.chat.dto.ChatMessageResponse;
import com.youtubeai.backend.chat.dto.ChatSessionCreateRequest;
import com.youtubeai.backend.chat.dto.ChatSessionResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface ChatService {

    ChatSessionResponse createSession(UUID userId, ChatSessionCreateRequest request);

    Page<ChatSessionResponse> getSessions(UUID userId, String query, Pageable pageable);

    Page<ChatMessageResponse> getMessages(UUID userId, UUID sessionId, Pageable pageable);

    ChatMessageResponse addMessage(UUID userId, UUID sessionId, ChatMessageCreateRequest request);

    void deleteSession(UUID userId, UUID sessionId);
}
