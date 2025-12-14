package com.example.foodWorld.service;

import com.example.foodWorld.dto.LoginRequest;
import com.example.foodWorld.dto.RegisterRequest;
import com.example.foodWorld.response.AuthResponse;
import com.example.foodWorld.response.UserResponse;

public interface UserService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    UserResponse getCurrentUser(String email);
}

