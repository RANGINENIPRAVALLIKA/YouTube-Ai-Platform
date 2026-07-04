package com.youtubeai.backend.chat.repository;

import com.youtubeai.backend.chat.entity.ChatSession;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface ChatSessionRepository extends JpaRepository<ChatSession, UUID> {

    Page<ChatSession> findByUserId(UUID userId, Pageable pageable);

    Optional<ChatSession> findByIdAndUserId(UUID id, UUID userId);

    long countByUserId(UUID userId);

    @Query("""
            select session from ChatSession session
            where session.user.id = :userId
              and (
                lower(session.title) like lower(concat('%', :query, '%'))
                or exists (
                    select message.id from ChatMessage message
                    where message.session = session
                      and lower(message.content) like lower(concat('%', :query, '%'))
                )
              )
            """)
    Page<ChatSession> searchByUserId(@Param("userId") UUID userId, @Param("query") String query, Pageable pageable);
}
