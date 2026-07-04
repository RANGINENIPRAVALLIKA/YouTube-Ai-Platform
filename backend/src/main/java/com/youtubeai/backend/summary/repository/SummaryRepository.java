package com.youtubeai.backend.summary.repository;

import com.youtubeai.backend.summary.entity.Summary;
import com.youtubeai.backend.summary.entity.SummaryType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface SummaryRepository extends JpaRepository<Summary, UUID> {

    Page<Summary> findByTranscriptIdAndTranscriptVideoUserId(UUID transcriptId, UUID userId, Pageable pageable);

    Optional<Summary> findByIdAndTranscriptVideoUserId(UUID id, UUID userId);

    boolean existsByTranscriptIdAndSummaryType(UUID transcriptId, SummaryType summaryType);

    long countByTranscriptVideoUserId(UUID userId);

    @Query("""
            select summary
            from Summary summary
            where summary.transcript.id = :transcriptId
              and summary.transcript.video.user.id = :userId
              and (
                    lower(summary.summaryText) like lower(concat('%', :query, '%'))
                 or lower(summary.aiModel) like lower(concat('%', :query, '%'))
                 or lower(cast(summary.summaryType as string)) like lower(concat('%', :query, '%'))
              )
            """)
    Page<Summary> searchByTranscriptIdAndUserId(
            @Param("transcriptId") UUID transcriptId,
            @Param("userId") UUID userId,
            @Param("query") String query,
            Pageable pageable
    );
}
