package com.youtubeai.backend.ai.client;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.youtubeai.backend.ai.config.GeminiProperties;
import com.youtubeai.backend.ai.exception.AIIntegrationException;
import com.youtubeai.backend.ai.model.AIProvider;
import com.youtubeai.backend.ai.model.AIRequest;
import com.youtubeai.backend.ai.model.AIResponse;
import com.youtubeai.backend.ai.model.GeminiErrorResponse;
import com.youtubeai.backend.ai.model.GeminiGenerateContentRequest;
import com.youtubeai.backend.ai.model.GeminiGenerateContentResponse;
import com.youtubeai.backend.ai.provider.AIProviderClient;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;
import reactor.util.retry.Retry;

import java.time.Duration;
import java.time.Instant;
import java.util.concurrent.TimeoutException;

@Component
@RequiredArgsConstructor
public class GeminiClient implements AIProviderClient {

    private static final String GENERATE_CONTENT_PATH = "/v1beta/models/{model}:generateContent";

    private final GeminiProperties properties;
    private final WebClient geminiWebClient;
    private final ObjectMapper objectMapper;

    @Override
    public AIProvider provider() {
        return AIProvider.GEMINI;
    }

    @Override
    public AIResponse generate(AIRequest request) {
        validateConfiguration();
        String model = resolveModel(request);

        GeminiGenerateContentResponse response = geminiWebClient.post()
                .uri(uriBuilder -> uriBuilder
                        .path(GENERATE_CONTENT_PATH)
                        .queryParam("key", properties.apiKey())
                        .build(model))
                .bodyValue(GeminiGenerateContentRequest.fromPrompt(request.prompt()))
                .retrieve()
                .onStatus(HttpStatusCode::isError, clientResponse -> clientResponse.bodyToMono(String.class)
                        .map(responseBody -> toGeminiException(clientResponse.statusCode(), responseBody)))
                .bodyToMono(GeminiGenerateContentResponse.class)
                .timeout(resolveTimeout())
                .retryWhen(Retry.backoff(resolveMaxRetries(), Duration.ofMillis(500))
                        .filter(this::isRetryable)
                        .onRetryExhaustedThrow((retryBackoffSpec, retrySignal) -> retrySignal.failure()))
                .block();

        String content = response == null ? "" : response.extractText();
        if (content.isBlank()) {
            throw new AIIntegrationException("Gemini API returned an empty response");
        }

        return new AIResponse(provider(), model, content, Instant.now());
    }

    private String resolveModel(AIRequest request) {
        if (request.model() != null && !request.model().isBlank()) {
            return request.model();
        }
        return properties.model();
    }

    private void validateConfiguration() {
        if (properties.apiKey() == null || properties.apiKey().isBlank()) {
            throw new AIIntegrationException("Gemini API key is not configured");
        }
        if (properties.baseUrl() == null || properties.baseUrl().isBlank()) {
            throw new AIIntegrationException("Gemini base URL is not configured");
        }
        if (properties.model() == null || properties.model().isBlank()) {
            throw new AIIntegrationException("Gemini model is not configured");
        }
    }

    private AIIntegrationException toGeminiException(HttpStatusCode statusCode, String responseBody) {
        try {
            GeminiErrorResponse errorResponse = objectMapper.readValue(responseBody, GeminiErrorResponse.class);
            return new AIIntegrationException(errorResponse.message(), isRetryableStatus(statusCode));
        } catch (Exception exception) {
            return new AIIntegrationException("Gemini API request failed", isRetryableStatus(statusCode));
        }
    }

    private boolean isRetryable(Throwable throwable) {
        if (throwable instanceof TimeoutException) {
            return true;
        }
        if (throwable instanceof AIIntegrationException aiIntegrationException) {
            return aiIntegrationException.isRetryable();
        }
        if (throwable instanceof WebClientResponseException responseException) {
            return responseException.getStatusCode().is5xxServerError()
                    || responseException.getStatusCode().value() == 429;
        }
        return false;
    }

    private boolean isRetryableStatus(HttpStatusCode statusCode) {
        return statusCode.is5xxServerError() || statusCode.value() == 429;
    }

    private Duration resolveTimeout() {
        return properties.timeout() == null ? Duration.ofSeconds(30) : properties.timeout();
    }

    private int resolveMaxRetries() {
        return Math.max(properties.maxRetries(), 0);
    }
}
