package com.rosebeauty.backend.dto;

import com.rosebeauty.backend.entity.Role;

public record UserResponse(Long id, String firebaseUid, String email, String displayName, Role role) {}
