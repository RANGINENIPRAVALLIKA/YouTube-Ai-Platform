package com.youtubeai.backend.notes.service;

import com.youtubeai.backend.notes.dto.NoteCreateRequest;
import com.youtubeai.backend.notes.dto.NoteResponse;
import com.youtubeai.backend.notes.dto.NoteUpdateRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface NoteService {

    NoteResponse createNote(UUID userId, NoteCreateRequest request);

    Page<NoteResponse> getNotes(UUID userId, String query, Pageable pageable);

    NoteResponse updateNote(UUID userId, UUID noteId, NoteUpdateRequest request);

    void deleteNote(UUID userId, UUID noteId);
}
