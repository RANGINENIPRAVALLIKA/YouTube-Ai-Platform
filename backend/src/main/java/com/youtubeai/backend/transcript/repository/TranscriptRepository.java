package com.youtubeai.backend.transcript.repository;

import com.youtubeai.backend.transcript.entity.Transcript;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface TranscriptRepository extends JpaRepository<Transcript, UUID> {

    Optional<Transcript> findByVideoIdAndVideoUserId(UUID videoId, UUID userId);

    Optional<Transcript> findByIdAndVideoUserId(UUID id, UUID userId);

    boolean existsByVideoId(UUID videoId);

    long countByVideoUserId(UUID userId);

    Page<Transcript> findByVideo_UserId(UUID userId, Pageable pageable);
}
