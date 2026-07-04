package com.youtubeai.backend.video.entity;

import com.youtubeai.backend.user.entity.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
        name = "videos",
        uniqueConstraints = {
                @UniqueConstraint(name = "uk_videos_user_youtube_video_id", columnNames = {"user_id", "youtube_video_id"})
        },
        indexes = {
                @Index(name = "idx_videos_user_id", columnList = "user_id"),
                @Index(name = "idx_videos_youtube_video_id", columnList = "youtube_video_id"),
                @Index(name = "idx_videos_title", columnList = "title"),
                @Index(name = "idx_videos_category", columnList = "category")
        }
)
public class Video {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "youtube_video_id", nullable = false, length = 32)
    private String youtubeVideoId;

    @Column(name = "youtube_url", nullable = false, length = 500)
    private String youtubeUrl;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "thumbnail_url", length = 500)
    private String thumbnailUrl;

    @Column(name = "channel_name", length = 180)
    private String channelName;

    @Column
    private Integer duration;

    @Column(length = 40)
    private String language;

    @Column(length = 100)
    private String category;

    @Column(name = "published_at")
    private Instant publishedAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
        normalizeFields();
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
        normalizeFields();
    }

    private void normalizeFields() {
        youtubeVideoId = trim(youtubeVideoId);
        youtubeUrl = trim(youtubeUrl);
        title = trim(title);
        description = trim(description);
        thumbnailUrl = trim(thumbnailUrl);
        channelName = trim(channelName);
        language = trim(language);
        category = trim(category);
    }

    private String trim(String value) {
        return value == null ? null : value.trim();
    }
}
