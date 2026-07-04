package com.youtubeai.backend.translation.repository;

import com.youtubeai.backend.translation.entity.SupportedLanguage;
import com.youtubeai.backend.translation.entity.Translation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface TranslationRepository extends JpaRepository<Translation, UUID> {

    Page<Translation> findByTranscriptIdAndTranscriptVideoUserId(UUID transcriptId, UUID userId, Pageable pageable);

    Optional<Translation> findByIdAndTranscriptVideoUserId(UUID id, UUID userId);

    boolean existsByTranscriptIdAndTargetLanguage(UUID transcriptId, SupportedLanguage targetLanguage);

    long countByTranscriptVideoUserId(UUID userId);

    @Query("""
            select translation
            from Translation translation
            where translation.transcript.id = :transcriptId
              and translation.transcript.video.user.id = :userId
              and (
                    lower(translation.translatedText) like lower(concat('%', :query, '%'))
                 or lower(translation.sourceLanguage) like lower(concat('%', :query, '%'))
                 or lower(translation.aiModel) like lower(concat('%', :query, '%'))
                 or lower(cast(translation.targetLanguage as string)) like lower(concat('%', :query, '%'))
              )
            """)
    Page<Translation> searchByTranscriptIdAndUserId(
            @Param("transcriptId") UUID transcriptId,
            @Param("userId") UUID userId,
            @Param("query") String query,
            Pageable pageable
    );
}
