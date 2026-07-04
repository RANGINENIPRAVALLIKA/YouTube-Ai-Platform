package com.youtubeai.backend.user.service;

import com.youtubeai.backend.user.dto.UserCreateRequest;
import com.youtubeai.backend.user.dto.UserResponse;
import com.youtubeai.backend.user.dto.UserUpdateRequest;

import java.util.List;
import java.util.UUID;

public interface UserService {

    UserResponse createUser(UserCreateRequest request);

    UserResponse getUserById(UUID id);

    UserResponse getUserByEmail(String email);

    List<UserResponse> getUsers();

    UserResponse updateUser(UUID id, UserUpdateRequest request);

    void disableUser(UUID id);
}
