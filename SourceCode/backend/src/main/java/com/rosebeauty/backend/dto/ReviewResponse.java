package com.rosebeauty.backend.dto;

import java.time.LocalDateTime;

public record ReviewResponse(
        Long id,
        Long productId,
        String productName,
        Long userId,
        String author,
        Integer rating,
        String title,
        String comment,
        boolean verifiedBuyer,
        LocalDateTime createdAt) {}
