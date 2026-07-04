package com.youtubeai.backend.ai.provider;

import com.youtubeai.backend.ai.model.AIProvider;
import com.youtubeai.backend.ai.model.AIRequest;
import com.youtubeai.backend.ai.model.AIResponse;

public interface AIProviderClient {

    AIProvider provider();

    AIResponse generate(AIRequest request);
}
