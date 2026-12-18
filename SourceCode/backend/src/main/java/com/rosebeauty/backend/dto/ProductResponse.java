package com.rosebeauty.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import com.rosebeauty.backend.entity.SkinType;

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
        LocalDateTime createdAt,
        List<SkinType> skinTypes,
        double averageRating,
        long reviewCount) {}
