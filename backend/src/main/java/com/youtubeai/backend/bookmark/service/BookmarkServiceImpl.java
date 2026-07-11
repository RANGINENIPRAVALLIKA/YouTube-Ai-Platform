package com.youtubeai.backend.bookmark.service;

import com.youtubeai.backend.bookmark.dto.BookmarkCreateRequest;
import com.youtubeai.backend.bookmark.dto.BookmarkResponse;
import com.youtubeai.backend.bookmark.entity.Bookmark;
import com.youtubeai.backend.bookmark.mapper.BookmarkMapper;
import com.youtubeai.backend.bookmark.repository.BookmarkRepository;
import com.youtubeai.backend.exception.ConflictException;
import com.youtubeai.backend.exception.ResourceNotFoundException;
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
public class BookmarkServiceImpl implements BookmarkService {

    private final BookmarkRepository bookmarkRepository;
    private final UserRepository userRepository;
    private final VideoRepository videoRepository;
    private final TranscriptRepository transcriptRepository;
    private final SummaryRepository summaryRepository;
    private final BookmarkMapper bookmarkMapper;

    @Override
    public BookmarkResponse createBookmark(UUID userId, BookmarkCreateRequest request) {
        User user = userRepository.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Video video = videoRepository.findByIdAndUserId(request.videoId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Video not found"));
        if (bookmarkRepository.existsByUserIdAndVideoIdAndTimestampSeconds(userId, video.getId(), request.timestampSeconds())) {
            throw new ConflictException("Bookmark for this timestamp already exists");
        }
        Transcript transcript = request.transcriptId() == null ? null : transcriptRepository.findByIdAndVideoUserId(request.transcriptId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));
        Summary summary = request.summaryId() == null ? null : summaryRepository.findByIdAndTranscriptVideoUserId(request.summaryId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Summary not found"));
        return bookmarkMapper.toResponse(bookmarkRepository.save(bookmarkMapper.toEntity(request, user, video, transcript, summary)));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<BookmarkResponse> getBookmarks(UUID userId, String query, Pageable pageable) {
        String searchQuery = query == null ? "" : query.trim();
        Page<Bookmark> bookmarks = searchQuery.isBlank()
                ? bookmarkRepository.findByUserId(userId, pageable)
                : bookmarkRepository.searchByUserId(userId, searchQuery, pageable);
        return bookmarks.map(bookmarkMapper::toResponse);
    }

    @Override
    public void deleteBookmark(UUID userId, UUID bookmarkId) {
        Bookmark bookmark = bookmarkRepository.findByIdAndUserId(bookmarkId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Bookmark not found"));
        bookmarkRepository.delete(bookmark);
    }
}
