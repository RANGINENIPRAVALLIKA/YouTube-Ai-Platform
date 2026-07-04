package com.youtubeai.backend.ai.service;

import com.youtubeai.backend.ai.model.AIRequest;
import com.youtubeai.backend.ai.model.AIResponse;
import com.youtubeai.backend.summary.entity.SummaryType;
import com.youtubeai.backend.translation.entity.SupportedLanguage;

public interface AIService {

    AIResponse generate(AIRequest request);

    AIResponse generateSummary(String transcriptText, SummaryType summaryType);

    AIResponse translateTranscript(String transcriptText, SupportedLanguage targetLanguage);

    AIResponse chat(String transcriptText, String question);

    AIResponse generateQuiz(String transcriptText, int numberOfQuestions);
}
