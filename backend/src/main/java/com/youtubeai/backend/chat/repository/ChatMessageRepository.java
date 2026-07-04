package com.youtubeai.backend.chat.repository;

import com.youtubeai.backend.chat.entity.ChatMessage;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, UUID> {

    Page<ChatMessage> findBySessionIdAndSessionUserId(UUID sessionId, UUID userId, Pageable pageable);
}
