package com.youtubeai.backend.bookmark.mapper;

import com.youtubeai.backend.bookmark.dto.BookmarkCreateRequest;
import com.youtubeai.backend.bookmark.dto.BookmarkResponse;
import com.youtubeai.backend.bookmark.entity.Bookmark;
import com.youtubeai.backend.summary.entity.Summary;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.user.entity.User;
import com.youtubeai.backend.video.entity.Video;
import org.springframework.stereotype.Component;

@Component
public class BookmarkMapper {

    public Bookmark toEntity(BookmarkCreateRequest request, User user, Video video, Transcript transcript, Summary summary) {
        return Bookmark.builder()
                .user(user)
                .video(video)
                .transcript(transcript)
                .summary(summary)
                .timestampSeconds(request.timestampSeconds())
                .transcriptSection(request.transcriptSection())
                .summarySection(request.summarySection())
                .personalComment(request.personalComment())
                .build();
    }

    public BookmarkResponse toResponse(Bookmark bookmark) {
        return new BookmarkResponse(
                bookmark.getId(),
                bookmark.getVideo().getId(),
                bookmark.getTranscript() == null ? null : bookmark.getTranscript().getId(),
                bookmark.getSummary() == null ? null : bookmark.getSummary().getId(),
                bookmark.getTimestampSeconds(),
                bookmark.getTranscriptSection(),
                bookmark.getSummarySection(),
                bookmark.getPersonalComment(),
                bookmark.getCreatedAt()
        );
    }
}
