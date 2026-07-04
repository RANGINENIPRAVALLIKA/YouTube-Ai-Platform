package com.youtubeai.backend.quiz.repository;

import com.youtubeai.backend.quiz.entity.Attempt;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.UUID;

public interface AttemptRepository extends JpaRepository<Attempt, UUID> {

    Page<Attempt> findByUserId(UUID userId, Pageable pageable);

    long countByUserId(UUID userId);

    @Query("select coalesce(avg(attempt.percentage), 0) from Attempt attempt where attempt.user.id = :userId")
    double averagePercentageByUserId(@Param("userId") UUID userId);
}
