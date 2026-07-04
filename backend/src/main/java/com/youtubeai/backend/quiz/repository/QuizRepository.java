package com.youtubeai.backend.quiz.repository;

import com.youtubeai.backend.quiz.entity.Quiz;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface QuizRepository extends JpaRepository<Quiz, UUID> {

    Page<Quiz> findByTranscriptIdAndTranscriptVideoUserId(UUID transcriptId, UUID userId, Pageable pageable);

    Optional<Quiz> findByIdAndTranscriptVideoUserId(UUID id, UUID userId);

    long countByTranscriptVideoUserId(UUID userId);

    @Query("""
            select quiz from Quiz quiz
            where quiz.transcript.video.user.id = :userId
              and lower(quiz.title) like lower(concat('%', :query, '%'))
            """)
    Page<Quiz> searchByUserId(@Param("userId") UUID userId, @Param("query") String query, Pageable pageable);
}
