package com.rosebeauty.backend.dto;

import java.util.List;
import java.util.Map;

/** Ürün sayfasındaki yorum sekmesi: ortalama, 5'ten 1'e yıldız dağılımı ve yorumlar. */
public record ProductReviewsResponse(
        double averageRating,
        long reviewCount,
        Map<Integer, Long> distribution,
        List<ReviewResponse> reviews) {}
