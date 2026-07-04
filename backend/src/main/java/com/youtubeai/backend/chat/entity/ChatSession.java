package com.youtubeai.backend.chat.entity;

import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "chat_sessions", indexes = {
        @Index(name = "idx_chat_sessions_user_id", columnList = "user_id"),
        @Index(name = "idx_chat_sessions_transcript_id", columnList = "transcript_id"),
        @Index(name = "idx_chat_sessions_title", columnList = "title")
})
public class ChatSession {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "transcript_id", nullable = false)
    private Transcript transcript;

    @Column(nullable = false, length = 180)
    private String title;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
        title = normalize(title);
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
        title = normalize(title);
    }

    private String normalize(String value) {
        return value == null ? null : value.trim();
    }
}
