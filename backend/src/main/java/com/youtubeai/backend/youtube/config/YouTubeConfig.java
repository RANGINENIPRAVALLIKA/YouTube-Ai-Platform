package com.youtubeai.backend.youtube.config;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
@EnableConfigurationProperties(YouTubeProperties.class)
public class YouTubeConfig {

    @Bean
    public WebClient youTubeWebClient(YouTubeProperties properties, WebClient.Builder builder) {
        return builder.baseUrl(properties.baseUrl()).build();
    }
}
