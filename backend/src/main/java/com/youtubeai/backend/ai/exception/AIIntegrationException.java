package com.youtubeai.backend.ai.exception;

public class AIIntegrationException extends RuntimeException {

    private final boolean retryable;

    public AIIntegrationException(String message) {
        super(message);
        this.retryable = false;
    }

    public AIIntegrationException(String message, boolean retryable) {
        super(message);
        this.retryable = retryable;
    }

    public boolean isRetryable() {
        return retryable;
    }
}
