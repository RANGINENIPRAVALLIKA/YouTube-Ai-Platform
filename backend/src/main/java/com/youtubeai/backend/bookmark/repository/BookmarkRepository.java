package com.youtubeai.backend.bookmark.repository;

import com.youtubeai.backend.bookmark.entity.Bookmark;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface BookmarkRepository extends JpaRepository<Bookmark, UUID> {

    Page<Bookmark> findByUserId(UUID userId, Pageable pageable);

    Optional<Bookmark> findByIdAndUserId(UUID id, UUID userId);

    long countByUserId(UUID userId);

    boolean existsByUserIdAndVideoIdAndTimestampSeconds(UUID userId, UUID videoId, Integer timestampSeconds);

    @Query("""
            select bookmark from Bookmark bookmark
            where bookmark.user.id = :userId
              and (
                lower(coalesce(bookmark.transcriptSection, '')) like lower(concat('%', :query, '%'))
                or lower(coalesce(bookmark.summarySection, '')) like lower(concat('%', :query, '%'))
                or lower(coalesce(bookmark.personalComment, '')) like lower(concat('%', :query, '%'))
              )
            """)
    Page<Bookmark> searchByUserId(@Param("userId") UUID userId, @Param("query") String query, Pageable pageable);
}
