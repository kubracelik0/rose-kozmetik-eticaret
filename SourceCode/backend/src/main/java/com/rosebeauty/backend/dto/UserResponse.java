package com.rosebeauty.backend.dto;

import com.rosebeauty.backend.entity.Role;
import com.rosebeauty.backend.entity.SkinType;

public record UserResponse(Long id, String firebaseUid, String email, String displayName, Role role,
                           SkinType skinType) {}
