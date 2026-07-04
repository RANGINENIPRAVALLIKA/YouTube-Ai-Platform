package com.youtubeai.backend.bookmark.entity;

import com.youtubeai.backend.summary.entity.Summary;
import com.youtubeai.backend.transcript.entity.Transcript;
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
@Table(name = "bookmarks", indexes = {
        @Index(name = "idx_bookmarks_user_id", columnList = "user_id"),
        @Index(name = "idx_bookmarks_video_id", columnList = "video_id"),
        @Index(name = "idx_bookmarks_timestamp", columnList = "timestamp_seconds")
})
public class Bookmark {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "video_id", nullable = false)
    private Video video;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "transcript_id")
    private Transcript transcript;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "summary_id")
    private Summary summary;

    @Column(name = "timestamp_seconds", nullable = false)
    private Integer timestampSeconds;

    @Column(name = "transcript_section", columnDefinition = "TEXT")
    private String transcriptSection;

    @Column(name = "summary_section", columnDefinition = "TEXT")
    private String summarySection;

    @Column(name = "personal_comment", columnDefinition = "TEXT")
    private String personalComment;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() {
        createdAt = Instant.now();
    }
}
