package com.youtubeai.backend.ai.service;

import com.youtubeai.backend.ai.client.GeminiClient;
import com.youtubeai.backend.ai.model.AIProvider;
import com.youtubeai.backend.ai.model.AIRequest;
import com.youtubeai.backend.ai.model.AIResponse;
import com.youtubeai.backend.ai.prompt.PromptBuilder;
import com.youtubeai.backend.summary.entity.SummaryType;
import com.youtubeai.backend.translation.entity.SupportedLanguage;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class GeminiService implements AIService {

    private final GeminiClient geminiClient;
    private final PromptBuilder promptBuilder;

    @Override
    public AIResponse generate(AIRequest request) {
        return geminiClient.generate(request);
    }

    @Override
    public AIResponse generateSummary(String transcriptText, SummaryType summaryType) {
        return generate(new AIRequest(
                AIProvider.GEMINI,
                null,
                promptBuilder.buildSummaryPrompt(transcriptText, summaryType),
                Map.of("operation", "summary", "summaryType", summaryType.name())
        ));
    }

    @Override
    public AIResponse translateTranscript(String transcriptText, SupportedLanguage targetLanguage) {
        return generate(new AIRequest(
                AIProvider.GEMINI,
                null,
                promptBuilder.buildTranslationPrompt(transcriptText, targetLanguage),
                Map.of("operation", "translation", "targetLanguage", targetLanguage.name())
        ));
    }

    @Override
    public AIResponse chat(String transcriptText, String question) {
        return generate(new AIRequest(
                AIProvider.GEMINI,
                null,
                promptBuilder.buildChatPrompt(transcriptText, question),
                Map.of("operation", "chat")
        ));
    }

    @Override
    public AIResponse generateQuiz(String transcriptText, int numberOfQuestions) {
        return generate(new AIRequest(
                AIProvider.GEMINI,
                null,
                promptBuilder.buildQuizPrompt(transcriptText, numberOfQuestions),
                Map.of("operation", "quiz", "numberOfQuestions", numberOfQuestions)
        ));
    }
}
