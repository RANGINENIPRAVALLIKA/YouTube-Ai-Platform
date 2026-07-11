package com.youtubeai.backend.video.repository;

import com.youtubeai.backend.video.entity.Video;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface VideoRepository extends JpaRepository<Video, UUID> {

    Page<Video> findByUserId(UUID userId, Pageable pageable);

    Optional<Video> findByIdAndUserId(UUID id, UUID userId);

    Optional<Video> findByUserIdAndYoutubeVideoId(UUID userId, String youtubeVideoId);

    boolean existsByUserIdAndYoutubeVideoId(UUID userId, String youtubeVideoId);

    long countByUserId(UUID userId);

    @Query("""
            select video
            from Video video
            where video.user.id = :userId
              and (
                    lower(video.title) like lower(concat('%', :query, '%'))
                 or lower(coalesce(video.description, '')) like lower(concat('%', :query, '%'))
                 or lower(coalesce(video.channelName, '')) like lower(concat('%', :query, '%'))
                 or lower(coalesce(video.category, '')) like lower(concat('%', :query, '%'))
              )
            """)
    Page<Video> searchByUserId(@Param("userId") UUID userId, @Param("query") String query, Pageable pageable);
}
