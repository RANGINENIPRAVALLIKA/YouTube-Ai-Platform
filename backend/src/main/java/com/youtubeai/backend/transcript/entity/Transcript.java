package com.youtubeai.backend.transcript.entity;

import com.youtubeai.backend.video.entity.Video;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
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
        name = "transcripts",
        indexes = {
                @Index(name = "idx_transcripts_video_id", columnList = "video_id", unique = true),
                @Index(name = "idx_transcripts_language", columnList = "language"),
                @Index(name = "idx_transcripts_status", columnList = "status")
        }
)
public class Transcript {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "video_id", nullable = false, unique = true)
    private Video video;

    @Column(nullable = false, length = 40)
    private String language;

    @Column(name = "transcript_text", nullable = false, columnDefinition = "TEXT")
    private String transcriptText;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private TranscriptSource source;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private TranscriptStatus status;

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

        if (source == null) {
            source = TranscriptSource.MANUAL;
        }
        if (status == null) {
            status = TranscriptStatus.AVAILABLE;
        }
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
        normalizeFields();
    }

    private void normalizeFields() {
        language = trim(language);
        transcriptText = trim(transcriptText);
    }

    private String trim(String value) {
        return value == null ? null : value.trim();
    }
}
