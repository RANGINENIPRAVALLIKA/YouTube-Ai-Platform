package com.youtubeai.backend.chat.mapper;

import com.youtubeai.backend.chat.dto.ChatMessageResponse;
import com.youtubeai.backend.chat.dto.ChatSessionCreateRequest;
import com.youtubeai.backend.chat.dto.ChatSessionResponse;
import com.youtubeai.backend.chat.entity.ChatMessage;
import com.youtubeai.backend.chat.entity.ChatRole;
import com.youtubeai.backend.chat.entity.ChatSession;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.user.entity.User;
import org.springframework.stereotype.Component;

@Component
public class ChatMapper {

    private static final String DEFAULT_TITLE = "Video Chat";

    public ChatSession toSession(ChatSessionCreateRequest request, User user, Transcript transcript) {
        return ChatSession.builder()
                .user(user)
                .transcript(transcript)
                .title(resolveTitle(request.title()))
                .build();
    }

    public ChatMessage toMessage(ChatSession session, ChatRole role, String content, String aiModel) {
        return ChatMessage.builder()
                .session(session)
                .role(role)
                .content(content)
                .aiModel(aiModel)
                .build();
    }

    public ChatSessionResponse toSessionResponse(ChatSession session) {
        return new ChatSessionResponse(
                session.getId(),
                session.getTranscript().getId(),
                session.getTitle(),
                session.getCreatedAt(),
                session.getUpdatedAt()
        );
    }

    public ChatMessageResponse toMessageResponse(ChatMessage message) {
        return new ChatMessageResponse(
                message.getId(),
                message.getRole(),
                message.getContent(),
                message.getAiModel(),
                message.getCreatedAt()
        );
    }

    private String resolveTitle(String title) {
        return title == null || title.isBlank() ? DEFAULT_TITLE : title;
    }
}
