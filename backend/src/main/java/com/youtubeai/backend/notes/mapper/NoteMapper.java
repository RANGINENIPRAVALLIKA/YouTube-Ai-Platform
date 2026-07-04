package com.youtubeai.backend.notes.mapper;

import com.youtubeai.backend.notes.dto.NoteCreateRequest;
import com.youtubeai.backend.notes.dto.NoteResponse;
import com.youtubeai.backend.notes.dto.NoteUpdateRequest;
import com.youtubeai.backend.notes.entity.Note;
import com.youtubeai.backend.summary.entity.Summary;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.user.entity.User;
import com.youtubeai.backend.video.entity.Video;
import org.springframework.stereotype.Component;

@Component
public class NoteMapper {

    public Note toEntity(NoteCreateRequest request, User user, Video video, Transcript transcript, Summary summary) {
        return Note.builder()
                .user(user)
                .video(video)
                .transcript(transcript)
                .summary(summary)
                .title(request.title())
                .content(request.content())
                .pinned(request.pinned())
                .build();
    }

    public void updateEntity(Note note, NoteUpdateRequest request) {
        note.setTitle(request.title());
        note.setContent(request.content());
        note.setPinned(request.pinned());
    }

    public NoteResponse toResponse(Note note) {
        return new NoteResponse(
                note.getId(),
                note.getVideo() == null ? null : note.getVideo().getId(),
                note.getTranscript() == null ? null : note.getTranscript().getId(),
                note.getSummary() == null ? null : note.getSummary().getId(),
                note.getTitle(),
                note.getContent(),
                note.isPinned(),
                note.getCreatedAt(),
                note.getUpdatedAt()
        );
    }
}
