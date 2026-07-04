package com.youtubeai.backend.youtube.client;

import com.youtubeai.backend.youtube.config.YouTubeProperties;
import com.youtubeai.backend.youtube.dto.YouTubeTranscriptData;
import com.youtubeai.backend.youtube.dto.YouTubeVideoMetadata;
import com.youtubeai.backend.youtube.dto.YouTubeVideosResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.Duration;
import java.time.Instant;
import java.util.Optional;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Component
@RequiredArgsConstructor
public class YouTubeApiClient implements YouTubeClient {

    private static final String VIDEOS_PATH = "/videos";
    private static final Pattern ISO_8601_DURATION_PATTERN =
            Pattern.compile("PT(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+)S)?");

    private final WebClient youTubeWebClient;
    private final YouTubeProperties properties;

    @Override
    public YouTubeVideoMetadata fetchMetadata(String youtubeVideoId) {

        if (properties.apiKey() == null || properties.apiKey().isBlank()) {
            throw new YouTubeApiException("YouTube API key is not configured");
        }

        YouTubeVideosResponse response = youTubeWebClient.get()
                .uri(uriBuilder -> uriBuilder.path(VIDEOS_PATH)
                        .queryParam("part", "snippet,contentDetails")
                        .queryParam("id", youtubeVideoId)
                        .queryParam("key", properties.apiKey())
                        .build())
                .retrieve()
                .bodyToMono(YouTubeVideosResponse.class)
                .block(Duration.ofSeconds(20));

        YouTubeVideosResponse.Item item = Optional.ofNullable(response)
                .flatMap(value -> value.items().stream().findFirst())
                .orElseThrow(() ->
                        new YouTubeApiException("YouTube video metadata not found"));

        return new YouTubeVideoMetadata(
                youtubeVideoId,
                item.snippet().title(),
                item.snippet().description(),
                thumbnailUrl(item.snippet().thumbnails()),
                item.snippet().channelTitle(),
                parseDurationSeconds(item.contentDetails().duration()),
                item.snippet().defaultAudioLanguage(),
                item.snippet().categoryId(),
                item.snippet().publishedAt() == null
                        ? null
                        : Instant.parse(item.snippet().publishedAt())
        );
    }

    /**
     * TEMPORARY IMPLEMENTATION
     * Replace with a real transcript API later.
     */
    @Override
    public YouTubeTranscriptData fetchTranscript(String youtubeVideoId, String language) {

        String transcript = """
                Welcome to YouTube AI Platform.

                This is a temporary transcript used during development.

                This transcript allows the Transcript module,
                AI Chat, Summary, Translation, Highlights,
                Bookmarks and other features to be tested
                without depending on YouTube transcript availability.
                """;

        return new YouTubeTranscriptData(
                youtubeVideoId,
                language,
                transcript
        );
    }

    private String thumbnailUrl(YouTubeVideosResponse.Thumbnails thumbnails) {

        if (thumbnails == null) {
            return null;
        }

        if (thumbnails.maxres() != null) {
            return thumbnails.maxres().url();
        }

        if (thumbnails.standard() != null) {
            return thumbnails.standard().url();
        }

        if (thumbnails.high() != null) {
            return thumbnails.high().url();
        }

        return thumbnails.medium() == null
                ? null
                : thumbnails.medium().url();
    }

    private Integer parseDurationSeconds(String duration) {

        if (duration == null || duration.isBlank()) {
            return null;
        }

        Matcher matcher = ISO_8601_DURATION_PATTERN.matcher(duration);

        if (!matcher.matches()) {
            return null;
        }

        int hours = parsePart(matcher.group(1));
        int minutes = parsePart(matcher.group(2));
        int seconds = parsePart(matcher.group(3));

        return hours * 3600 + minutes * 60 + seconds;
    }

    private int parsePart(String value) {
        return value == null ? 0 : Integer.parseInt(value);
    }
}
