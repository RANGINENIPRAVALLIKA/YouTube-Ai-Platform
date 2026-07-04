package com.youtubeai.backend.notes.repository;

import com.youtubeai.backend.notes.entity.Note;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface NoteRepository extends JpaRepository<Note, UUID> {

    Page<Note> findByUserId(UUID userId, Pageable pageable);

    Optional<Note> findByIdAndUserId(UUID id, UUID userId);

    long countByUserId(UUID userId);

    @Query("""
            select note from Note note
            where note.user.id = :userId
              and (
                lower(note.title) like lower(concat('%', :query, '%'))
                or lower(note.content) like lower(concat('%', :query, '%'))
              )
            """)
    Page<Note> searchByUserId(@Param("userId") UUID userId, @Param("query") String query, Pageable pageable);
}
