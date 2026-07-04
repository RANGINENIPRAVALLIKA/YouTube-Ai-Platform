package com.youtubeai.backend.ai.config;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
@EnableConfigurationProperties(GeminiProperties.class)
public class AIConfig {

    @Bean
    public WebClient geminiWebClient(GeminiProperties properties, WebClient.Builder builder) {
        return builder
                .baseUrl(properties.baseUrl())
                .build();
    }
}
