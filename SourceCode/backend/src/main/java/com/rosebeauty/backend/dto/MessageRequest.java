package com.rosebeauty.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record MessageRequest(
        @NotBlank(message = "Subject cannot be empty") @Size(max = 200) String subject,
        @NotBlank(message = "Message cannot be empty") @Size(max = 3000) String message) {}
