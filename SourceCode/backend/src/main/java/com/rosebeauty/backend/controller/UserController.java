package com.rosebeauty.backend.controller;

import org.springframework.web.bind.annotation.*;

import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.dto.SkinTypeRequest;
import com.rosebeauty.backend.dto.UserResponse;
import com.rosebeauty.backend.security.CurrentUserService;
import com.rosebeauty.backend.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final CurrentUserService currentUser;
    private final UserService userService;

    // Giriş yapan kullanıcının bilgisi ve rolü (USER / ADMIN)
    @GetMapping("/me")
    public UserResponse me() {
        return DtoMapper.toDto(currentUser.requireUser());
    }

    // Cilt testi sonucunu profile kaydeder
    @PutMapping("/me/skin-type")
    public UserResponse updateSkinType(@Valid @RequestBody SkinTypeRequest req) {
        return userService.updateSkinType(currentUser.requireUser(), req.skinType());
    }
}
