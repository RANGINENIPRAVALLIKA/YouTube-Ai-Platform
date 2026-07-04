package com.youtubeai.backend.youtube.service;

import com.youtubeai.backend.youtube.client.YouTubeClient;
import com.youtubeai.backend.youtube.dto.YouTubeTranscriptData;
import com.youtubeai.backend.youtube.dto.YouTubeVideoMetadata;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class YouTubeServiceImpl implements YouTubeService {

    private final YouTubeClient youTubeClient;

    @Override
    public YouTubeVideoMetadata getMetadata(String youtubeVideoId) {
        return youTubeClient.fetchMetadata(youtubeVideoId);
    }

    @Override
    public YouTubeTranscriptData getTranscript(String youtubeVideoId, String language) {
        return youTubeClient.fetchTranscript(youtubeVideoId, language);
    }
}
