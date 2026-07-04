package com.youtubeai.backend.translation.entity;

import com.youtubeai.backend.transcript.entity.Transcript;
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
        name = "translations",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_translations_transcript_target_language",
                        columnNames = {"transcript_id", "target_language"}
                )
        },
        indexes = {
                @Index(name = "idx_translations_transcript_id", columnList = "transcript_id"),
                @Index(name = "idx_translations_target_language", columnList = "target_language"),
                @Index(name = "idx_translations_status", columnList = "translation_status")
        }
)
public class Translation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "transcript_id", nullable = false)
    private Transcript transcript;

    @Column(name = "source_language", nullable = false, length = 40)
    private String sourceLanguage;

    @Enumerated(EnumType.STRING)
    @Column(name = "target_language", nullable = false, length = 40)
    private SupportedLanguage targetLanguage;

    @Column(name = "translated_text", nullable = false, columnDefinition = "TEXT")
    private String translatedText;

    @Column(name = "ai_model", nullable = false, length = 120)
    private String aiModel;

    @Enumerated(EnumType.STRING)
    @Column(name = "translation_status", nullable = false, length = 30)
    private TranslationStatus translationStatus;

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

        if (translationStatus == null) {
            translationStatus = TranslationStatus.COMPLETED;
        }
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
        normalizeFields();
    }

    private void normalizeFields() {
        sourceLanguage = trim(sourceLanguage);
        translatedText = trim(translatedText);
        aiModel = trim(aiModel);
    }

    private String trim(String value) {
        return value == null ? null : value.trim();
    }
}
