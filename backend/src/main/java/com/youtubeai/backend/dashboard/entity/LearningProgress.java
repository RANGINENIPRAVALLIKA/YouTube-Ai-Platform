package com.youtubeai.backend.dashboard.entity;

import com.youtubeai.backend.user.entity.User;
import com.youtubeai.backend.video.entity.Video;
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
@Table(name = "learning_progress", uniqueConstraints = {
        @UniqueConstraint(name = "uk_learning_progress_user_video", columnNames = {"user_id", "video_id"})
}, indexes = {
        @Index(name = "idx_learning_progress_user_id", columnList = "user_id"),
        @Index(name = "idx_learning_progress_completed", columnList = "completed")
})
public class LearningProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "video_id", nullable = false)
    private Video video;

    @Column(nullable = false)
    private boolean watched;

    @Column(nullable = false)
    private boolean completed;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    @PreUpdate
    void onSave() {
        updatedAt = Instant.now();
    }
}
