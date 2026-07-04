package com.youtubeai.backend.dashboard.repository;

import com.youtubeai.backend.dashboard.entity.LearningProgress;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

public interface LearningProgressRepository extends JpaRepository<LearningProgress, UUID> {

    Optional<LearningProgress> findByUserIdAndVideoId(UUID userId, UUID videoId);

    long countByUserIdAndWatchedTrue(UUID userId);

    long countByUserIdAndCompletedTrue(UUID userId);

    long countByUserIdAndUpdatedAtAfter(UUID userId, Instant since);
}
