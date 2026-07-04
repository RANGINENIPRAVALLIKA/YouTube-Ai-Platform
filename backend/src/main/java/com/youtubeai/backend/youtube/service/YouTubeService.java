package com.youtubeai.backend.youtube.service;

import com.youtubeai.backend.youtube.dto.YouTubeTranscriptData;
import com.youtubeai.backend.youtube.dto.YouTubeVideoMetadata;

public interface YouTubeService {

    YouTubeVideoMetadata getMetadata(String youtubeVideoId);

    YouTubeTranscriptData getTranscript(String youtubeVideoId, String language);
}
