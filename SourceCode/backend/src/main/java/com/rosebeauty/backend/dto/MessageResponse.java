package com.rosebeauty.backend.dto;

import java.time.LocalDateTime;

public record MessageResponse(
        Long id,
        String senderEmail,
        String senderName,
        String subject,
        String message,
        String reply,
        LocalDateTime sentAt,
        LocalDateTime repliedAt) {}
