package com.youtubeai.backend.user.mapper;

import com.youtubeai.backend.user.dto.UserCreateRequest;
import com.youtubeai.backend.user.dto.UserResponse;
import com.youtubeai.backend.user.entity.Role;
import com.youtubeai.backend.user.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public User toEntity(UserCreateRequest request, String encodedPassword) {
        return User.builder()
                .fullName(request.fullName())
                .email(request.email())
                .passwordHash(encodedPassword)
                .role(Role.USER)
                .enabled(true)
                .build();
    }

    public UserResponse toResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.isEnabled(),
                user.getCreatedAt(),
                user.getUpdatedAt()
        );
    }
}
