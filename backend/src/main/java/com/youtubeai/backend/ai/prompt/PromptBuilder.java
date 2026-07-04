package com.youtubeai.backend.ai.prompt;

import com.youtubeai.backend.summary.entity.SummaryType;
import com.youtubeai.backend.translation.entity.SupportedLanguage;
import org.springframework.stereotype.Component;

@Component
public class PromptBuilder {

    public String buildSummaryPrompt(String transcriptText, SummaryType summaryType) {
        return """
                Create a %s learning summary from this transcript.
                Keep the response factual and grounded only in the transcript.

                Transcript:
                %s
                """.formatted(summaryType.name(), transcriptText);
    }

    public String buildTranslationPrompt(String transcriptText, SupportedLanguage targetLanguage) {
        return """
                Translate the following transcript into %s.
                Preserve meaning, learning context, and technical terms.

                Transcript:
                %s
                """.formatted(targetLanguage.name(), transcriptText);
    }

    public String buildChatPrompt(String transcriptText, String question) {
        return """
                Answer the user question using only this transcript.
                If the answer is not present, say that the transcript does not contain enough information.

                Transcript:
                %s

                Question:
                %s
                """.formatted(transcriptText, question);
    }

    public String buildQuizPrompt(String transcriptText, int numberOfQuestions) {
        return """
                Generate %d learning quiz questions from this transcript.
                Include MCQ, true/false, fill-in-the-blank, and short-answer questions.

                Transcript:
                %s
                """.formatted(numberOfQuestions, transcriptText);
    }
}
