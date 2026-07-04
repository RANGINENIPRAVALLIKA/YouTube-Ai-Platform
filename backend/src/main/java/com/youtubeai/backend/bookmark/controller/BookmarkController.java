package com.youtubeai.backend.bookmark.controller;

import com.youtubeai.backend.bookmark.dto.BookmarkCreateRequest;
import com.youtubeai.backend.bookmark.dto.BookmarkResponse;
import com.youtubeai.backend.bookmark.service.BookmarkService;
import com.youtubeai.backend.security.user.CustomUserDetails;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.UUID;

@Validated
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/bookmarks")
public class BookmarkController {

    private final BookmarkService bookmarkService;

    @PostMapping
    public ResponseEntity<BookmarkResponse> createBookmark(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody BookmarkCreateRequest request
    ) {
        BookmarkResponse response = bookmarkService.createBookmark(userDetails.getId(), request);
        return ResponseEntity.created(URI.create("/api/bookmarks/" + response.id())).body(response);
    }

    @GetMapping
    public ResponseEntity<Page<BookmarkResponse>> getBookmarks(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(name = "q", required = false) @Size(max = 120) String query,
            @PageableDefault(size = 20, sort = "createdAt") Pageable pageable
    ) {
        return ResponseEntity.ok(bookmarkService.getBookmarks(userDetails.getId(), query, pageable));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBookmark(@AuthenticationPrincipal CustomUserDetails userDetails, @PathVariable UUID id) {
        bookmarkService.deleteBookmark(userDetails.getId(), id);
    }
}
