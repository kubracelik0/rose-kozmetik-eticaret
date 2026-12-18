package com.rosebeauty.backend.dto;

import com.rosebeauty.backend.entity.SkinType;

import jakarta.validation.constraints.NotNull;

public record SkinTypeRequest(@NotNull(message = "Skin type is required") SkinType skinType) {}
