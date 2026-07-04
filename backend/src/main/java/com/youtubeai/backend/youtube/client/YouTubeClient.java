package com.youtubeai.backend.youtube.client;

import com.youtubeai.backend.youtube.dto.YouTubeTranscriptData;
import com.youtubeai.backend.youtube.dto.YouTubeVideoMetadata;

public interface YouTubeClient {

    YouTubeVideoMetadata fetchMetadata(String youtubeVideoId);

    YouTubeTranscriptData fetchTranscript(String youtubeVideoId, String language);
}
