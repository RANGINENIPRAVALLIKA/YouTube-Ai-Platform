package com.youtubeai.backend.notes.controller;

import com.youtubeai.backend.notes.dto.NoteCreateRequest;
import com.youtubeai.backend.notes.dto.NoteResponse;
import com.youtubeai.backend.notes.dto.NoteUpdateRequest;
import com.youtubeai.backend.notes.service.NoteService;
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
@RequestMapping("/api/notes")
public class NoteController {

    private final NoteService noteService;

    @PostMapping
    public ResponseEntity<NoteResponse> createNote(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody NoteCreateRequest request
    ) {
        NoteResponse response = noteService.createNote(userDetails.getId(), request);
        return ResponseEntity.created(URI.create("/api/notes/" + response.id())).body(response);
    }

    @GetMapping
    public ResponseEntity<Page<NoteResponse>> getNotes(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(name = "q", required = false) @Size(max = 120) String query,
            @PageableDefault(size = 20, sort = "updatedAt") Pageable pageable
    ) {
        return ResponseEntity.ok(noteService.getNotes(userDetails.getId(), query, pageable));
    }

    @PutMapping("/{id}")
    public ResponseEntity<NoteResponse> updateNote(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID id,
            @Valid @RequestBody NoteUpdateRequest request
    ) {
        return ResponseEntity.ok(noteService.updateNote(userDetails.getId(), id, request));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteNote(@AuthenticationPrincipal CustomUserDetails userDetails, @PathVariable UUID id) {
        noteService.deleteNote(userDetails.getId(), id);
    }
}
