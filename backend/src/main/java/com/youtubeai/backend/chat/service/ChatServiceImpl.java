package com.youtubeai.backend.chat.service;

import com.youtubeai.backend.ai.model.AIResponse;
import com.youtubeai.backend.ai.service.AIService;
import com.youtubeai.backend.chat.dto.ChatMessageCreateRequest;
import com.youtubeai.backend.chat.dto.ChatMessageResponse;
import com.youtubeai.backend.chat.dto.ChatSessionCreateRequest;
import com.youtubeai.backend.chat.dto.ChatSessionResponse;
import com.youtubeai.backend.chat.entity.ChatMessage;
import com.youtubeai.backend.chat.entity.ChatRole;
import com.youtubeai.backend.chat.entity.ChatSession;
import com.youtubeai.backend.chat.mapper.ChatMapper;
import com.youtubeai.backend.chat.repository.ChatMessageRepository;
import com.youtubeai.backend.chat.repository.ChatSessionRepository;
import com.youtubeai.backend.exception.ResourceNotFoundException;
import com.youtubeai.backend.transcript.entity.Transcript;
import com.youtubeai.backend.transcript.repository.TranscriptRepository;
import com.youtubeai.backend.user.entity.User;
import com.youtubeai.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class ChatServiceImpl implements ChatService {

    private final ChatSessionRepository sessionRepository;
    private final ChatMessageRepository messageRepository;
    private final TranscriptRepository transcriptRepository;
    private final UserRepository userRepository;
    private final ChatMapper chatMapper;
    private final AIService aiService;

    @Override
    public ChatSessionResponse createSession(UUID userId, ChatSessionCreateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Transcript transcript = transcriptRepository.findByIdAndVideoUserId(request.transcriptId(), userId)
                .orElseThrow(() -> new ResourceNotFoundException("Transcript not found"));

        return chatMapper.toSessionResponse(sessionRepository.save(chatMapper.toSession(request, user, transcript)));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ChatSessionResponse> getSessions(UUID userId, String query, Pageable pageable) {
        String searchQuery = query == null ? "" : query.trim();
        Page<ChatSession> sessions = searchQuery.isBlank()
                ? sessionRepository.findByUserId(userId, pageable)
                : sessionRepository.searchByUserId(userId, searchQuery, pageable);
        return sessions.map(chatMapper::toSessionResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ChatMessageResponse> getMessages(UUID userId, UUID sessionId, Pageable pageable) {
        findSession(userId, sessionId);
        return messageRepository.findBySessionIdAndSessionUserId(sessionId, userId, pageable)
                .map(chatMapper::toMessageResponse);
    }

    @Override
    public ChatMessageResponse addMessage(UUID userId, UUID sessionId, ChatMessageCreateRequest request) {
        ChatSession session = findSession(userId, sessionId);
        
        // Fetch last 10 messages of history, ordered by createdAt descending
        Page<ChatMessage> prevMessagesPage = messageRepository.findBySessionIdAndSessionUserId(
                sessionId, 
                userId, 
                PageRequest.of(0, 10, Sort.by(Sort.Direction.DESC, "createdAt"))
        );
        
        // Format them in chronological order
        List<ChatMessage> chronological = new ArrayList<>(prevMessagesPage.getContent());
        Collections.reverse(chronological);
        
        StringBuilder historyBuilder = new StringBuilder();
        for (ChatMessage msg : chronological) {
            historyBuilder.append(msg.getRole().name()).append(": ").append(msg.getContent()).append("\n");
        }
        
        String promptQuestion;
        if (historyBuilder.length() > 0) {
            promptQuestion = "Conversation history:\n" + historyBuilder.toString() + "\nUser question:\n" + request.message();
        } else {
            promptQuestion = request.message();
        }

        messageRepository.save(chatMapper.toMessage(session, ChatRole.USER, request.message(), null));
        AIResponse aiResponse = aiService.chat(session.getTranscript().getTranscriptText(), promptQuestion);
        ChatMessage assistantMessage = messageRepository.save(
                chatMapper.toMessage(session, ChatRole.ASSISTANT, aiResponse.content(), aiResponse.model())
        );
        return chatMapper.toMessageResponse(assistantMessage);
    }

    @Override
    public void deleteSession(UUID userId, UUID sessionId) {
        sessionRepository.delete(findSession(userId, sessionId));
    }

    private ChatSession findSession(UUID userId, UUID sessionId) {
        return sessionRepository.findByIdAndUserId(sessionId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Chat session not found"));
    }
}
