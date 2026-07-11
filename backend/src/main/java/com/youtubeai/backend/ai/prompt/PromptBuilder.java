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
                You MUST format the output as a professional learning summary with the following markdown headers:

                # Video Title: [Provide a descriptive title for this video summary]

                ## Overview
                [Provide a concise high-level overview of the video's contents]

                ## Important Concepts
                [List and explain the main ideas, terminology, or concepts introduced]

                ## Detailed Explanation
                [Explain the content in detail, breaking it down logically]

                ## Examples
                [Describe any examples, analogies, or use-cases mentioned in the transcript]

                ## Key Takeaways
                [Bullet points summarizing the most important lessons or takeaways]

                ## Conclusion
                [Wrap up the summary with a brief conclusion]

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
                If the answer is not present or cannot be answered using only the transcript, you MUST output exactly: "This information is not available in the transcript."
                Do not make up or assume any details.

                Transcript:
                %s

                Question:
                %s
                """.formatted(transcriptText, question);
    }

    public String buildQuizPrompt(String transcriptText, int numberOfQuestions) {
        return """
                Generate exactly %d multiple-choice questions (MCQ) from this transcript.
                Return ONLY a JSON object matching this structure:
                {
                  "title": "Quiz - [Provide a descriptive title based on the video topic]",
                  "questions": [
                    {
                      "questionText": "Question content here?",
                      "correctAnswer": "Option text that is correct",
                      "explanation": "Why this answer is correct",
                      "points": 10,
                      "options": [
                        {"optionText": "Option A text", "correct": true},
                        {"optionText": "Option B text", "correct": false},
                        {"optionText": "Option C text", "correct": false},
                        {"optionText": "Option D text", "correct": false}
                      ]
                    }
                  ]
                }

                Make sure there are exactly 4 options for each question, and exactly one option is marked as correct (correct = true).
                Return ONLY the raw JSON text. Do not wrap it in markdown code blocks or add any comments.

                Transcript:
                %s
                """.formatted(numberOfQuestions, transcriptText);
    }
}
