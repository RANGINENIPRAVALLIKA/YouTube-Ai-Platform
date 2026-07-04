package com.youtubeai.backend.notes.service;

import com.youtubeai.backend.exception.BadRequestException;
import com.youtubeai.backend.exception.ResourceNotFoundException;
import com.youtubeai.backend.notes.dto.NoteCreateRequest;
import com.youtubeai.backend.notes.dto.NoteResponse;
import com.youtubeai.backend.notes.dto.NoteUpdateRequest;
import com.youtubeai.backend.notes.entity.Note;
import com.youtubeai.backend.notes.mapper.NoteMapper;
import com.youtubeai.backend.notes.repository.NoteRepository;
import com.youtubeai.backend.summary.entity.Summary;
import com.youtubeai.backend.summary.repository.SummaryRepository;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.transcript.repository.TranscriptRepository;
import com.youtubeai.backend.user.entity.User;
import com.youtubeai.backend.user.repository.UserRepository;
import com.youtubeai.backend.video.entity.Video;
import com.youtubeai.backend.video.repository.VideoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class NoteServiceImpl implements NoteService {

    private final NoteRepository noteRepository;
    private final UserRepository userRepository;
    private final VideoRepository videoRepository;
    private final TranscriptRepository transcriptRepository;
    private final SummaryRepository summaryRepository;
    private final NoteMapper noteMapper;

    @Override
    public NoteResponse createNote(UUID userId, NoteCreateRequest request) {
        if (request.videoId() == null && request.transcriptId() == null && request.summaryId() == null) {
            throw new BadRequestException("Note must be linked to a video, transcript, or summary");
        }
        User user = userRepository.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Video video = request.videoId() == null ? null : videoRepository.findByIdAndUserId(request.videoId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Video not found"));
        Transcript transcript = request.transcriptId() == null ? null : transcriptRepository.findByIdAndVideoUserId(request.transcriptId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));
        Summary summary = request.summaryId() == null ? null : summaryRepository.findByIdAndTranscriptVideoUserId(request.summaryId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Summary not found"));

        return noteMapper.toResponse(noteRepository.save(noteMapper.toEntity(request, user, video, transcript, summary)));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<NoteResponse> getNotes(UUID userId, String query, Pageable pageable) {
        String searchQuery = query == null ? "" : query.trim();
        Page<Note> notes = searchQuery.isBlank()
                ? noteRepository.findByUserId(userId, pageable)
                : noteRepository.searchByUserId(userId, searchQuery, pageable);
        return notes.map(noteMapper::toResponse);
    }

    @Override
    public NoteResponse updateNote(UUID userId, UUID noteId, NoteUpdateRequest request) {
        Note note = findNote(userId, noteId);
        noteMapper.updateEntity(note, request);
        return noteMapper.toResponse(noteRepository.save(note));
    }

    @Override
    public void deleteNote(UUID userId, UUID noteId) {
        noteRepository.delete(findNote(userId, noteId));
    }

    private Note findNote(UUID userId, UUID noteId) {
        return noteRepository.findByIdAndUserId(noteId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Note not found"));
    }
}
