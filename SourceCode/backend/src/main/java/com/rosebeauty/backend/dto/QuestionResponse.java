package com.rosebeauty.backend.dto;

import java.time.LocalDateTime;

public record QuestionResponse(
        Long id,
        Long productId,
        String productName,
        String askedBy,
        String question,
        String answer,
        LocalDateTime askedAt,
        LocalDateTime answeredAt) {}
