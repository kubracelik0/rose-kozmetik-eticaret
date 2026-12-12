package com.rosebeauty.backend.controller;

import org.springframework.web.bind.annotation.*;

import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.dto.UserResponse;
import com.rosebeauty.backend.security.CurrentUserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final CurrentUserService currentUser;

    // Giriş yapan kullanıcının bilgisi ve rolü (USER / ADMIN)
    @GetMapping("/me")
    public UserResponse me() {
        return DtoMapper.toDto(currentUser.requireUser());
    }
}
