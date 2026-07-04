package com.youtubeai.backend.bookmark.service;

import com.youtubeai.backend.bookmark.dto.BookmarkCreateRequest;
import com.youtubeai.backend.bookmark.dto.BookmarkResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface BookmarkService {

    BookmarkResponse createBookmark(UUID userId, BookmarkCreateRequest request);

    Page<BookmarkResponse> getBookmarks(UUID userId, String query, Pageable pageable);

    void deleteBookmark(UUID userId, UUID bookmarkId);
}
