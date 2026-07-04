package com.youtubeai.backend.auth.service;

import com.youtubeai.backend.auth.dto.LoginRequest;
import com.youtubeai.backend.auth.dto.LoginResponse;
import com.youtubeai.backend.auth.dto.RegisterRequest;
import com.youtubeai.backend.auth.dto.RegisterResponse;

public interface AuthService {

    RegisterResponse register(RegisterRequest request);

    LoginResponse login(LoginRequest request);
}
