package com.rosebeauty.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProductResponse(
        Long id,
        String name,
        String brand,
        String description,
        BigDecimal price,
        Integer stock,
        String imageUrl,
        String howToUse,
        Boolean bestseller,
        Long categoryId,
        String categoryName,
        LocalDateTime createdAt) {}
