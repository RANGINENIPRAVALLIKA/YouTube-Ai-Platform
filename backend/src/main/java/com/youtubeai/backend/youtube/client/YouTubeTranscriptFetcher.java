package com.youtubeai.backend.youtube.client;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.youtubeai.backend.youtube.dto.YouTubeTranscriptData;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.ExchangeStrategies;
import org.springframework.web.reactive.function.client.WebClient;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;
import org.xml.sax.InputSource;

import javax.xml.XMLConstants;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.StringReader;
import java.net.URI;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.regex.Pattern;

@Component
@RequiredArgsConstructor
@Slf4j
public class YouTubeTranscriptFetcher {

    private static final String PLAYER_RESPONSE_MARKER = "ytInitialPlayerResponse";
    private static final String TIMED_TEXT_ENDPOINT = "https://www.youtube.com/api/timedtext";
    private static final Pattern HTML_TAG_PATTERN = Pattern.compile("<[^>]+>");
    private static final Pattern INNERTUBE_API_KEY_PATTERN = Pattern.compile("\"INNERTUBE_API_KEY\"\\s*:\\s*\"([^\"]+)\"");
    private static final Pattern INNERTUBE_CLIENT_VERSION_PATTERN = Pattern.compile("\"INNERTUBE_CLIENT_VERSION\"\\s*:\\s*\"([^\"]+)\"");
    private static final Pattern VISITOR_DATA_PATTERN = Pattern.compile("\"VISITOR_DATA\"\\s*:\\s*\"([^\"]+)\"");
    private static final Pattern INNERTUBE_REGION_PATTERN = Pattern.compile("\"INNERTUBE_CONTEXT\".*?\"gl\"\\s*:\\s*\"([^\"]+)\"", Pattern.DOTALL);
    private static final int MAX_YOUTUBE_RESPONSE_BYTES = 10 * 1024 * 1024;

    private final ObjectMapper objectMapper;
    private final WebClient youtubePageClient = WebClient.builder()
            .baseUrl("https://www.youtube.com")
            .exchangeStrategies(ExchangeStrategies.builder()
                    .codecs(configurer -> configurer.defaultCodecs().maxInMemorySize(MAX_YOUTUBE_RESPONSE_BYTES))
                    .build())
            .defaultHeader(HttpHeaders.USER_AGENT, "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
            .defaultHeader(HttpHeaders.ACCEPT, "text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.8,*/*;q=0.7")
            .defaultHeader(HttpHeaders.ACCEPT_LANGUAGE, "en-US,en;q=0.9")
            .build();

    public YouTubeTranscriptData fetch(String youtubeVideoId, String preferredLanguage) {
        try {
            String requestedLanguage = normalizeLanguage(Optional.ofNullable(preferredLanguage).orElse("en"));
            log.info("Transcript import started. youtubeVideoId={}, preferredLanguage={}", youtubeVideoId, requestedLanguage);

            CaptionDiscovery discovery = discoverCaptionTracks(youtubeVideoId, requestedLanguage);
            List<CaptionTrack> tracks = discovery.tracks();
            if (tracks.isEmpty()) {
                throw new YouTubeApiException("No captions available: captionTracks are absent");
            }

            log.info("captionTracks count={}", tracks.size());
            List<CaptionAttemptFailure> failures = new ArrayList<>();
            List<CaptionTrack> rankedTracks = rankCaptionTracks(tracks, requestedLanguage);
            Optional<TranscriptFetchSuccess> initialTimedTextResult = tryTimedTextTracks(
                    youtubeVideoId,
                    initialTimedTextTracks(rankedTracks, requestedLanguage),
                    failures
            );
            if (initialTimedTextResult.isPresent()) {
                return initialTimedTextResult.get().toTranscriptData(youtubeVideoId);
            }

            Optional<CaptionParseResult> innertubeTranscript = fetchTranscriptFromInnertubePanel(
                    youtubeVideoId,
                    requestedLanguage,
                    discovery.pageContext()
            );
            if (innertubeTranscript.isPresent() && !innertubeTranscript.get().transcriptText().isBlank()) {
                CaptionParseResult result = innertubeTranscript.get();
                log.info(
                        "Transcript loaded from Innertube transcript panel. parser={}, segments={}, length={}",
                        result.parser(),
                        result.segmentCount(),
                        result.transcriptText().length()
                );
                return new YouTubeTranscriptData(youtubeVideoId, requestedLanguage, result.transcriptText());
            }

            Optional<TranscriptFetchSuccess> alternateTimedTextResult = tryTimedTextTracks(
                    youtubeVideoId,
                    remainingTimedTextTracks(rankedTracks, requestedLanguage),
                    failures
            );
            if (alternateTimedTextResult.isPresent()) {
                return alternateTimedTextResult.get().toTranscriptData(youtubeVideoId);
            }

            throw new YouTubeApiException("Empty timedtext response: captionTracks exist, but all caption responses were empty or unparsable. Attempts="
                    + summarizeFailures(failures));
        } catch (YouTubeApiException exception) {
            throw exception;
        } catch (Exception exception) {
            throw new YouTubeApiException("Unable to load YouTube transcript data", exception);
        }
    }

    private CaptionDiscovery discoverCaptionTracks(String youtubeVideoId, String preferredLanguage) {
        LinkedHashMap<String, CaptionTrack> tracks = new LinkedHashMap<>();
        YouTubePageContext pageContext = YouTubePageContext.fallback(preferredLanguage);

        HttpBody watchPage = getBody("/watch?v={videoId}&hl={language}&persist_hl=1", youtubeVideoId, preferredLanguage);
        log.info("YouTube watch page HTTP status={}", watchPage.statusCode());
        if (watchPage.body() != null && !watchPage.body().isBlank()) {
            pageContext = pageContextFromHtml(watchPage.body(), preferredLanguage);
            try {
                addCaptionTracks(tracks, readPlayerResponse(watchPage.body()), "watch-page");
            } catch (Exception exception) {
                log.warn("Unable to parse caption tracks from watch page. youtubeVideoId={}", youtubeVideoId, exception);
            }
        }

        for (PlayerClient playerClient : playerClients()) {
            try {
                JsonNode playerResponse = fetchInnertubePlayerResponse(youtubeVideoId, pageContext, playerClient);
                addCaptionTracks(tracks, playerResponse, "innertube-" + playerClient.clientName().toLowerCase(Locale.ROOT));
            } catch (Exception exception) {
                log.warn(
                        "Unable to parse caption tracks from Innertube client. youtubeVideoId={}, client={}",
                        youtubeVideoId,
                        playerClient.clientName(),
                        exception
                );
            }
        }

        return new CaptionDiscovery(new ArrayList<>(tracks.values()), pageContext);
    }

    private JsonNode readPlayerResponse(String html) throws Exception {
        return objectMapper.readTree(extractPlayerResponse(html));
    }

    private JsonNode fetchInnertubePlayerResponse(String youtubeVideoId, YouTubePageContext pageContext, PlayerClient playerClient) {
        Map<String, Object> payload = Map.of(
                "context", innertubeContext(pageContext, playerClient),
                "videoId", youtubeVideoId
        );

        JsonNode response = youtubePageClient.post()
                .uri(innertubeUri("/youtubei/v1/player", pageContext))
                .headers(headers -> addInnertubeHeaders(headers, pageContext, playerClient))
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(payload)
                .retrieve()
                .bodyToMono(JsonNode.class)
                .block(Duration.ofSeconds(20));

        if (response == null || response.isEmpty()) {
            throw new YouTubeApiException("Unable to load YouTube player response");
        }

        return response;
    }

    private Optional<CaptionParseResult> fetchTranscriptFromInnertubePanel(
            String youtubeVideoId,
            String preferredLanguage,
            YouTubePageContext pageContext
    ) {
        for (PlayerClient playerClient : playerClients()) {
            try {
                JsonNode nextResponse = fetchInnertubeNextResponse(youtubeVideoId, pageContext, playerClient);
                List<TranscriptEndpoint> transcriptEndpoints = findTranscriptEndpoints(nextResponse);
                log.info(
                        "Innertube transcript endpoint params discovered. client={}, count={}",
                        playerClient.clientName(),
                        transcriptEndpoints.size()
                );

                for (TranscriptEndpoint endpoint : transcriptEndpoints) {
                    JsonNode transcriptResponse = fetchInnertubeTranscriptResponse(endpoint, pageContext, playerClient);
                    CaptionParseResult result = parseInnertubeTranscript(transcriptResponse);
                    if (!result.transcriptText().isBlank()) {
                        return Optional.of(result);
                    }
                }
            } catch (Exception exception) {
                log.warn(
                        "Innertube transcript panel retrieval failed. youtubeVideoId={}, client={}",
                        youtubeVideoId,
                        playerClient.clientName(),
                        exception
                );
            }
        }

        return Optional.empty();
    }

    private JsonNode fetchInnertubeNextResponse(String youtubeVideoId, YouTubePageContext pageContext, PlayerClient playerClient) {
        Map<String, Object> payload = Map.of(
                "context", innertubeContext(pageContext, playerClient),
                "videoId", youtubeVideoId
        );

        JsonNode response = youtubePageClient.post()
                .uri(innertubeUri("/youtubei/v1/next", pageContext))
                .headers(headers -> addInnertubeHeaders(headers, pageContext, playerClient))
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(payload)
                .retrieve()
                .bodyToMono(JsonNode.class)
                .block(Duration.ofSeconds(20));

        if (response == null || response.isEmpty()) {
            throw new YouTubeApiException("Unable to load YouTube next response");
        }

        return response;
    }

    private JsonNode fetchInnertubeTranscriptResponse(
            TranscriptEndpoint endpoint,
            YouTubePageContext pageContext,
            PlayerClient playerClient
    ) {
        Map<String, Object> payload = Map.of(
                "context", innertubeContext(pageContext, playerClient, endpoint.clickTrackingParams()),
                "params", endpoint.params()
        );

        JsonNode response = youtubePageClient.post()
                .uri(innertubeUri("/youtubei/v1/get_transcript", pageContext))
                .headers(headers -> addInnertubeHeaders(headers, pageContext, playerClient))
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(payload)
                .retrieve()
                .bodyToMono(JsonNode.class)
                .block(Duration.ofSeconds(20));

        if (response == null || response.isEmpty()) {
            throw new YouTubeApiException("Unable to load YouTube transcript response");
        }

        return response;
    }

    private Map<String, Object> innertubeContext(YouTubePageContext pageContext, PlayerClient playerClient) {
        return innertubeContext(pageContext, playerClient, "");
    }

    private Map<String, Object> innertubeContext(
            YouTubePageContext pageContext,
            PlayerClient playerClient,
            String clickTrackingParams
    ) {
        LinkedHashMap<String, Object> client = new LinkedHashMap<>();
        client.put("clientName", playerClient.clientName());
        client.put("clientVersion", firstNonBlank(pageContext.clientVersion(), playerClient.clientVersion()));
        client.put("hl", pageContext.language());
        client.put("gl", pageContext.region());
        if (!pageContext.visitorData().isBlank()) {
            client.put("visitorData", pageContext.visitorData());
        }

        LinkedHashMap<String, Object> context = new LinkedHashMap<>();
        context.put("client", client);
        if (clickTrackingParams != null && !clickTrackingParams.isBlank()) {
            context.put("clickTracking", Map.of("clickTrackingParams", clickTrackingParams));
        }
        return context;
    }

    private String innertubeUri(String path, YouTubePageContext pageContext) {
        if (pageContext.apiKey().isBlank()) {
            return path + "?prettyPrint=false";
        }
        return path + "?key=" + encode(pageContext.apiKey()) + "&prettyPrint=false";
    }

    private void addInnertubeHeaders(HttpHeaders headers, YouTubePageContext pageContext, PlayerClient playerClient) {
        headers.set("Origin", "https://www.youtube.com");
        headers.set("Referer", "https://www.youtube.com/");
        headers.set("X-YouTube-Client-Name", playerClient.clientHeaderName());
        headers.set("X-YouTube-Client-Version", firstNonBlank(pageContext.clientVersion(), playerClient.clientVersion()));
        if (!pageContext.visitorData().isBlank()) {
            headers.set("X-Goog-Visitor-Id", pageContext.visitorData());
        }
    }

    private List<PlayerClient> playerClients() {
        return List.of(
                new PlayerClient("WEB", "1", "2.20260708.00.00"),
                new PlayerClient("WEB_EMBEDDED_PLAYER", "56", "1.20260708.00.00")
        );
    }

    private YouTubePageContext pageContextFromHtml(String html, String preferredLanguage) {
        return new YouTubePageContext(
                extractFirst(INNERTUBE_API_KEY_PATTERN, html).orElse(""),
                extractFirst(INNERTUBE_CLIENT_VERSION_PATTERN, html).orElse("2.20260708.00.00"),
                extractFirst(VISITOR_DATA_PATTERN, html).map(this::decode).orElse(""),
                preferredLanguage,
                extractFirst(INNERTUBE_REGION_PATTERN, html).orElse("US")
        );
    }

    private Optional<String> extractFirst(Pattern pattern, String value) {
        java.util.regex.Matcher matcher = pattern.matcher(value);
        if (matcher.find()) {
            return Optional.ofNullable(matcher.group(1));
        }
        return Optional.empty();
    }

    private String extractPlayerResponse(String html) {
        int markerIndex = html.indexOf(PLAYER_RESPONSE_MARKER);
        if (markerIndex < 0) {
            throw new YouTubeApiException("Unable to locate YouTube player response on watch page");
        }

        int jsonStart = html.indexOf('{', markerIndex);
        if (jsonStart < 0) {
            throw new YouTubeApiException("Unable to locate YouTube player response JSON");
        }

        int depth = 0;
        boolean inString = false;
        boolean escaping = false;

        for (int index = jsonStart; index < html.length(); index++) {
            char current = html.charAt(index);

            if (escaping) {
                escaping = false;
                continue;
            }

            if (current == '\\') {
                escaping = true;
                continue;
            }

            if (current == '"') {
                inString = !inString;
                continue;
            }

            if (inString) {
                continue;
            }

            if (current == '{') {
                depth++;
            } else if (current == '}') {
                depth--;
                if (depth == 0) {
                    return html.substring(jsonStart, index + 1);
                }
            }
        }

        throw new YouTubeApiException("Unable to parse YouTube player response JSON");
    }

    private void addCaptionTracks(LinkedHashMap<String, CaptionTrack> tracks, JsonNode root, String source) {
        for (JsonNode trackNode : findAllCaptionTracks(root)) {
            String baseUrl = trackNode.path("baseUrl").asText("");
            if (baseUrl.isBlank()) {
                continue;
            }

            CaptionTrack track = new CaptionTrack(
                    normalizeLanguage(trackNode.path("languageCode").asText("")),
                    trackNode.path("kind").asText("manual"),
                    readTrackName(trackNode),
                    baseUrl,
                    source
            );
            tracks.putIfAbsent(trackKey(track), track);
        }
    }

    private List<JsonNode> findAllCaptionTracks(JsonNode node) {
        List<JsonNode> tracks = new ArrayList<>();
        collectCaptionTracks(node, tracks);
        return tracks;
    }

    private void collectCaptionTracks(JsonNode node, List<JsonNode> tracks) {
        if (node == null || node.isMissingNode() || node.isNull()) {
            return;
        }

        JsonNode direct = node.path("captionTracks");
        if (direct.isArray()) {
            direct.forEach(tracks::add);
        }

        if (node.isObject() || node.isArray()) {
            node.elements().forEachRemaining(child -> collectCaptionTracks(child, tracks));
        }
    }

    private List<CaptionTrack> rankCaptionTracks(List<CaptionTrack> tracks, String preferredLanguage) {
        return tracks.stream()
                .sorted(Comparator
                        .comparingInt((CaptionTrack track) -> trackRank(track, preferredLanguage))
                        .thenComparing(CaptionTrack::languageCode)
                        .thenComparing(CaptionTrack::name))
                .toList();
    }

    private List<CaptionTrack> initialTimedTextTracks(List<CaptionTrack> rankedTracks, String preferredLanguage) {
        return rankedTracks.stream()
                .filter(track -> trackRank(track, preferredLanguage) <= 3)
                .toList();
    }

    private List<CaptionTrack> remainingTimedTextTracks(List<CaptionTrack> rankedTracks, String preferredLanguage) {
        return rankedTracks.stream()
                .filter(track -> trackRank(track, preferredLanguage) > 3)
                .toList();
    }

    private Optional<TranscriptFetchSuccess> tryTimedTextTracks(
            String youtubeVideoId,
            List<CaptionTrack> tracks,
            List<CaptionAttemptFailure> failures
    ) {
        for (CaptionTrack track : tracks) {
            log.info(
                    "Trying caption track. language={}, kind={}, name={}, source={}",
                    track.languageCode(),
                    track.kind(),
                    track.name(),
                    track.source()
            );

            for (String captionUrl : captionUrls(youtubeVideoId, track)) {
                CaptionParseResult result = tryCaptionUrl(captionUrl, track, failures);
                if (!result.transcriptText().isBlank()) {
                    log.info(
                            "Transcript loaded. language={}, kind={}, parser={}, segments={}, length={}",
                            track.languageCode(),
                            track.kind(),
                            result.parser(),
                            result.segmentCount(),
                            result.transcriptText().length()
                    );
                    return Optional.of(new TranscriptFetchSuccess(track.languageCode(), result.transcriptText()));
                }
            }
        }

        return Optional.empty();
    }

    private int trackRank(CaptionTrack track, String preferredLanguage) {
        boolean preferred = normalizeLanguage(track.languageCode()).equals(preferredLanguage)
                || normalizeLanguage(track.name()).contains(preferredLanguage);
        boolean english = "en".equals(normalizeLanguage(track.languageCode()));
        boolean autoGenerated = "asr".equalsIgnoreCase(track.kind());

        if (preferred && !autoGenerated) {
            return 0;
        }
        if (preferred) {
            return 1;
        }
        if (english && !autoGenerated) {
            return 2;
        }
        if (english) {
            return 3;
        }
        if (!autoGenerated) {
            return 4;
        }
        return 5;
    }

    private Set<String> captionUrls(String youtubeVideoId, CaptionTrack track) {
        LinkedHashSet<String> urls = new LinkedHashSet<>();
        urls.add(track.baseUrl());
        urls.add(withFormat(track.baseUrl(), "json3"));
        urls.add(withFormat(track.baseUrl(), "srv3"));
        urls.add(withFormat(track.baseUrl(), "vtt"));
        urls.add(removeQueryParam(track.baseUrl(), "fmt"));
        urls.add(toVideoGoogleHost(track.baseUrl()));
        urls.add(withFormat(toVideoGoogleHost(track.baseUrl()), "json3"));
        urls.add(withFormat(toVideoGoogleHost(track.baseUrl()), "srv3"));
        urls.add(withFormat(toVideoGoogleHost(track.baseUrl()), "vtt"));

        Map<String, String> baseParams = queryParams(track.baseUrl());
        LinkedHashMap<String, String> signedTimedTextParams = new LinkedHashMap<>(baseParams);
        signedTimedTextParams.put("v", firstNonBlank(signedTimedTextParams.get("v"), youtubeVideoId));
        signedTimedTextParams.put("lang", firstNonBlank(signedTimedTextParams.get("lang"), track.languageCode()));
        signedTimedTextParams.put("name", firstNonBlank(signedTimedTextParams.get("name"), track.name()));
        signedTimedTextParams.put("kind", firstNonBlank(signedTimedTextParams.get("kind"), "asr".equalsIgnoreCase(track.kind()) ? "asr" : ""));

        for (String format : List.of("json3", "srv3", "vtt", "")) {
            LinkedHashMap<String, String> params = new LinkedHashMap<>(signedTimedTextParams);
            params.put("fmt", format);
            urls.add(buildTimedTextUrl(params));
            urls.add(buildVideoGoogleTimedTextUrl(params));
        }

        LinkedHashMap<String, String> timedTextParams = new LinkedHashMap<>();
        timedTextParams.put("v", firstNonBlank(baseParams.get("v"), youtubeVideoId));
        timedTextParams.put("lang", firstNonBlank(baseParams.get("lang"), track.languageCode()));
        timedTextParams.put("name", firstNonBlank(baseParams.get("name"), track.name()));
        timedTextParams.put("kind", firstNonBlank(baseParams.get("kind"), "asr".equalsIgnoreCase(track.kind()) ? "asr" : ""));

        for (String format : List.of("json3", "srv3", "vtt", "")) {
            LinkedHashMap<String, String> params = new LinkedHashMap<>(timedTextParams);
            params.put("fmt", format);
            urls.add(buildTimedTextUrl(params));
            urls.add(buildVideoGoogleTimedTextUrl(params));
        }

        return urls;
    }

    private CaptionParseResult tryCaptionUrl(String captionUrl, CaptionTrack track, List<CaptionAttemptFailure> failures) {
        try {
            log.info("TimedText URL={}", captionUrl);
            HttpBody timedText = getAbsoluteBody(captionUrl);
            log.info("TimedText HTTP status={}", timedText.statusCode());

            if (timedText.statusCode() == HttpStatus.TOO_MANY_REQUESTS.value()) {
                throw new YouTubeApiException("Rate limiting: YouTube timedtext returned HTTP 429");
            }

            if (timedText.statusCode() == HttpStatus.FORBIDDEN.value()) {
                failures.add(new CaptionAttemptFailure(track.languageCode(), track.kind(), "HTTP_403"));
                return CaptionParseResult.empty();
            }

            if (timedText.statusCode() < 200 || timedText.statusCode() >= 300) {
                failures.add(new CaptionAttemptFailure(track.languageCode(), track.kind(), "HTTP_" + timedText.statusCode()));
                return CaptionParseResult.empty();
            }

            String captionBody = timedText.body();
            log.info("TimedText first 500 chars={}", firstChars(captionBody, 500));
            if (captionBody == null || captionBody.isBlank()) {
                failures.add(new CaptionAttemptFailure(track.languageCode(), track.kind(), "EMPTY_BODY"));
                return CaptionParseResult.empty();
            }

            CaptionParseResult parsed = parseTranscript(captionBody);
            if (parsed.transcriptText().isBlank()) {
                failures.add(new CaptionAttemptFailure(track.languageCode(), track.kind(), "EMPTY_PARSE_" + parsed.parser()));
            }
            return parsed;
        } catch (YouTubeApiException exception) {
            throw exception;
        } catch (Exception exception) {
            failures.add(new CaptionAttemptFailure(track.languageCode(), track.kind(), exception.getClass().getSimpleName()));
            log.warn("TimedText attempt failed. language={}, kind={}, url={}", track.languageCode(), track.kind(), captionUrl, exception);
            return CaptionParseResult.empty();
        }
    }

    private CaptionParseResult parseTranscript(String captionBody) throws Exception {
        String trimmed = captionBody.trim();
        if (trimmed.startsWith("{")) {
            return parseJsonTranscript(trimmed);
        }
        if (trimmed.startsWith("WEBVTT")) {
            return parseWebVttTranscript(trimmed);
        }
        return parseXmlTranscript(trimmed);
    }

    private List<TranscriptEndpoint> findTranscriptEndpoints(JsonNode node) {
        LinkedHashMap<String, TranscriptEndpoint> endpoints = new LinkedHashMap<>();
        collectTranscriptEndpoints(node, endpoints);
        return new ArrayList<>(endpoints.values());
    }

    private void collectTranscriptEndpoints(JsonNode node, LinkedHashMap<String, TranscriptEndpoint> endpoints) {
        if (node == null || node.isMissingNode() || node.isNull()) {
            return;
        }

        JsonNode direct = node.path("getTranscriptEndpoint").path("params");
        if (!direct.isMissingNode() && !direct.asText("").isBlank()) {
            String params = direct.asText();
            endpoints.putIfAbsent(params, new TranscriptEndpoint(params, node.path("clickTrackingParams").asText("")));
        }

        JsonNode alternate = node.path("transcriptEndpoint").path("params");
        if (!alternate.isMissingNode() && !alternate.asText("").isBlank()) {
            String params = alternate.asText();
            endpoints.putIfAbsent(params, new TranscriptEndpoint(params, node.path("clickTrackingParams").asText("")));
        }

        if (node.isObject() || node.isArray()) {
            node.elements().forEachRemaining(child -> collectTranscriptEndpoints(child, endpoints));
        }
    }

    private CaptionParseResult parseInnertubeTranscript(JsonNode transcriptResponse) {
        List<String> segments = new ArrayList<>();
        collectInnertubeTranscriptSegments(transcriptResponse, segments);
        return new CaptionParseResult("INNERTUBE_TRANSCRIPT", segments.size(), normalizeTranscriptText(String.join(" ", segments)));
    }

    private void collectInnertubeTranscriptSegments(JsonNode node, List<String> segments) {
        if (node == null || node.isMissingNode() || node.isNull()) {
            return;
        }

        JsonNode segment = node.path("transcriptSegmentRenderer");
        if (!segment.isMissingNode()) {
            String text = rendererText(segment.path("snippet"));
            if (!text.isBlank()) {
                segments.add(text);
            }
        }

        JsonNode cue = node.path("transcriptCueRenderer");
        if (!cue.isMissingNode()) {
            String text = rendererText(cue.path("cue"));
            if (!text.isBlank()) {
                segments.add(text);
            }
        }

        if (node.isObject() || node.isArray()) {
            node.elements().forEachRemaining(child -> collectInnertubeTranscriptSegments(child, segments));
        }
    }

    private String rendererText(JsonNode rendererTextNode) {
        if (rendererTextNode == null || rendererTextNode.isMissingNode() || rendererTextNode.isNull()) {
            return "";
        }

        String simpleText = rendererTextNode.path("simpleText").asText("");
        if (!simpleText.isBlank()) {
            return simpleText;
        }

        JsonNode runs = rendererTextNode.path("runs");
        if (!runs.isArray()) {
            return "";
        }

        StringBuilder text = new StringBuilder();
        for (JsonNode run : runs) {
            text.append(run.path("text").asText(""));
        }
        return text.toString();
    }

    private CaptionParseResult parseJsonTranscript(String captionBody) throws Exception {
        JsonNode events = objectMapper.readTree(captionBody).path("events");
        if (!events.isArray()) {
            return CaptionParseResult.empty("JSON3");
        }

        StringBuilder transcript = new StringBuilder();
        int segmentCount = 0;
        for (JsonNode event : events) {
            JsonNode segments = event.path("segs");
            if (!segments.isArray()) {
                continue;
            }
            for (JsonNode segment : segments) {
                String text = segment.path("utf8").asText("");
                if (!text.isBlank()) {
                    transcript.append(text);
                    segmentCount++;
                }
            }
            appendSpace(transcript);
        }

        return new CaptionParseResult("JSON3", segmentCount, normalizeTranscriptText(transcript.toString()));
    }

    private CaptionParseResult parseXmlTranscript(String captionBody) {
        CaptionParseResult domResult = parseXmlTranscriptWithDom(captionBody);
        if (!domResult.transcriptText().isBlank()) {
            return domResult;
        }

        String text = HTML_TAG_PATTERN.matcher(captionBody)
                .replaceAll(" ")
                .replace("&amp;", "&")
                .replace("&lt;", "<")
                .replace("&gt;", ">")
                .replace("&quot;", "\"")
                .replace("&#39;", "'");
        return new CaptionParseResult("XML_FALLBACK", text.isBlank() ? 0 : 1, normalizeTranscriptText(text));
    }

    private CaptionParseResult parseXmlTranscriptWithDom(String captionBody) {
        try {
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            factory.setFeature(XMLConstants.FEATURE_SECURE_PROCESSING, true);
            factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
            factory.setExpandEntityReferences(false);

            Document document = factory.newDocumentBuilder().parse(new InputSource(new StringReader(captionBody)));
            StringBuilder transcript = new StringBuilder();
            int segmentCount = 0;
            for (String elementName : List.of("text", "p")) {
                NodeList nodes = document.getElementsByTagName(elementName);
                for (int index = 0; index < nodes.getLength(); index++) {
                    String text = nodes.item(index).getTextContent();
                    if (text != null && !text.isBlank()) {
                        transcript.append(text).append(' ');
                        segmentCount++;
                    }
                }
            }
            return new CaptionParseResult("XML", segmentCount, normalizeTranscriptText(transcript.toString()));
        } catch (Exception exception) {
            log.debug("DOM caption XML parsing failed; falling back to tag stripping", exception);
            return CaptionParseResult.empty("XML");
        }
    }

    private CaptionParseResult parseWebVttTranscript(String captionBody) {
        StringBuilder transcript = new StringBuilder();
        int segmentCount = 0;
        for (String line : captionBody.split("\\R")) {
            String trimmed = line.trim();
            if (trimmed.isBlank()
                    || trimmed.equals("WEBVTT")
                    || trimmed.startsWith("Kind:")
                    || trimmed.startsWith("Language:")
                    || trimmed.contains("-->")
                    || trimmed.matches("^\\d+$")) {
                continue;
            }

            String text = HTML_TAG_PATTERN.matcher(trimmed).replaceAll("");
            if (!text.isBlank()) {
                transcript.append(text).append(' ');
                segmentCount++;
            }
        }
        return new CaptionParseResult("VTT", segmentCount, normalizeTranscriptText(transcript.toString()));
    }

    private HttpBody getBody(String uri, Object... uriVariables) {
        HttpBody response = youtubePageClient
                .get()
                .uri(uri, uriVariables)
                .exchangeToMono(clientResponse -> clientResponse.bodyToMono(String.class)
                        .defaultIfEmpty("")
                        .map(body -> new HttpBody(clientResponse.statusCode().value(), body)))
                .block(Duration.ofSeconds(25));

        if (response == null) {
            throw new YouTubeApiException("HTTP failure: YouTube returned no response");
        }

        return response;
    }

    private HttpBody getAbsoluteBody(String uri) {
        HttpBody response = youtubePageClient
                .get()
                .uri(URI.create(uri))
                .exchangeToMono(clientResponse -> clientResponse.bodyToMono(String.class)
                        .defaultIfEmpty("")
                        .map(body -> new HttpBody(clientResponse.statusCode().value(), body)))
                .block(Duration.ofSeconds(25));

        if (response == null) {
            throw new YouTubeApiException("HTTP failure: YouTube returned no response");
        }

        return response;
    }

    private String withFormat(String baseUrl, String format) {
        return setQueryParam(baseUrl, "fmt", format);
    }

    private String setQueryParam(String url, String key, String value) {
        URI uri = URI.create(url);
        LinkedHashMap<String, String> params = new LinkedHashMap<>(queryParams(url));
        params.put(key, value);
        return rebuildUri(uri, params);
    }

    private String removeQueryParam(String url, String key) {
        URI uri = URI.create(url);
        LinkedHashMap<String, String> params = new LinkedHashMap<>(queryParams(url));
        params.remove(key);
        return rebuildUri(uri, params);
    }

    private String rebuildUri(URI uri, LinkedHashMap<String, String> params) {
        String base = uri.getScheme() + "://" + uri.getHost() + Optional.ofNullable(uri.getRawPath()).orElse("");
        String query = buildQuery(params);
        return query.isBlank() ? base : base + "?" + query;
    }

    private String buildTimedTextUrl(LinkedHashMap<String, String> params) {
        String query = buildQuery(params);
        return query.isBlank() ? TIMED_TEXT_ENDPOINT : TIMED_TEXT_ENDPOINT + "?" + query;
    }

    private String buildVideoGoogleTimedTextUrl(LinkedHashMap<String, String> params) {
        String query = buildQuery(params);
        return query.isBlank() ? "https://video.google.com/timedtext" : "https://video.google.com/timedtext?" + query;
    }

    private String toVideoGoogleHost(String url) {
        URI uri = URI.create(url);
        String query = Optional.ofNullable(uri.getRawQuery()).orElse("");
        return "https://video.google.com/timedtext" + (query.isBlank() ? "" : "?" + query);
    }

    private String buildQuery(LinkedHashMap<String, String> params) {
        List<String> pairs = new ArrayList<>();
        for (Map.Entry<String, String> entry : params.entrySet()) {
            if (entry.getValue() == null || entry.getValue().isBlank()) {
                continue;
            }
            pairs.add(encode(entry.getKey()) + "=" + encode(entry.getValue()));
        }
        return String.join("&", pairs);
    }

    private LinkedHashMap<String, String> queryParams(String url) {
        LinkedHashMap<String, String> params = new LinkedHashMap<>();
        URI uri = URI.create(url);
        String query = uri.getRawQuery();
        if (query == null || query.isBlank()) {
            return params;
        }

        for (String pair : query.split("&")) {
            if (pair.isBlank()) {
                continue;
            }
            int separator = pair.indexOf('=');
            String key = separator < 0 ? pair : pair.substring(0, separator);
            String value = separator < 0 ? "" : pair.substring(separator + 1);
            params.put(decode(key), decode(value));
        }
        return params;
    }

    private String readTrackName(JsonNode track) {
        JsonNode simpleText = track.path("name").path("simpleText");
        if (!simpleText.isMissingNode() && !simpleText.asText("").isBlank()) {
            return simpleText.asText();
        }

        JsonNode runs = track.path("name").path("runs");
        if (!runs.isArray()) {
            return "";
        }

        StringBuilder name = new StringBuilder();
        for (JsonNode run : runs) {
            name.append(run.path("text").asText(""));
        }
        return name.toString();
    }

    private String normalizeLanguage(String value) {
        if (value == null || value.isBlank()) {
            return "";
        }
        String normalized = value.trim().toLowerCase(Locale.ROOT);
        if (normalized.length() >= 2) {
            return normalized.substring(0, 2);
        }
        return normalized;
    }

    private String normalizeTranscriptText(String value) {
        return value == null ? "" : value.trim().replaceAll("\\s+", " ");
    }

    private void appendSpace(StringBuilder value) {
        if (!value.isEmpty() && !value.toString().endsWith(" ")) {
            value.append(' ');
        }
    }

    private String firstNonBlank(String first, String fallback) {
        return first == null || first.isBlank() ? fallback : first;
    }

    private String trackKey(CaptionTrack track) {
        return track.languageCode() + "|" + track.kind() + "|" + track.name() + "|" + track.baseUrl();
    }

    private String summarizeFailures(List<CaptionAttemptFailure> failures) {
        if (failures.isEmpty()) {
            return "none";
        }

        LinkedHashMap<String, Integer> counts = new LinkedHashMap<>();
        for (CaptionAttemptFailure failure : failures) {
            String key = failure.languageCode() + "/" + failure.kind() + "/" + failure.reason();
            counts.put(key, counts.getOrDefault(key, 0) + 1);
        }

        List<String> summary = new ArrayList<>();
        counts.forEach((key, count) -> summary.add(key + "=" + count));
        return String.join(", ", summary);
    }

    private String firstChars(String value, int length) {
        if (value == null) {
            return "<null>";
        }
        String normalized = value.replaceAll("\\s+", " ").trim();
        return normalized.length() <= length ? normalized : normalized.substring(0, length);
    }

    private String encode(String value) {
        return URLEncoder.encode(value, StandardCharsets.UTF_8).replace("+", "%20");
    }

    private String decode(String value) {
        return URLDecoder.decode(value, StandardCharsets.UTF_8);
    }

    private record CaptionDiscovery(List<CaptionTrack> tracks, YouTubePageContext pageContext) {
    }

    private record YouTubePageContext(
            String apiKey,
            String clientVersion,
            String visitorData,
            String language,
            String region
    ) {

        private static YouTubePageContext fallback(String language) {
            return new YouTubePageContext("", "2.20260708.00.00", "", language, "US");
        }
    }

    private record PlayerClient(String clientName, String clientHeaderName, String clientVersion) {
    }

    private record CaptionTrack(String languageCode, String kind, String name, String baseUrl, String source) {
    }

    private record CaptionAttemptFailure(String languageCode, String kind, String reason) {
    }

    private record TranscriptEndpoint(String params, String clickTrackingParams) {
    }

    private record TranscriptFetchSuccess(String languageCode, String transcriptText) {

        private YouTubeTranscriptData toTranscriptData(String youtubeVideoId) {
            return new YouTubeTranscriptData(youtubeVideoId, languageCode, transcriptText);
        }
    }

    private record HttpBody(int statusCode, String body) {
    }

    private record CaptionParseResult(String parser, int segmentCount, String transcriptText) {

        private static CaptionParseResult empty() {
            return empty("NONE");
        }

        private static CaptionParseResult empty(String parser) {
            return new CaptionParseResult(parser, 0, "");
        }
    }
}
