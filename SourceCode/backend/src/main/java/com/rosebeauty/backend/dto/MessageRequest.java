package com.rosebeauty.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record MessageRequest(
        @NotBlank(message = "Konu boş olamaz") @Size(max = 200) String subject,
        @NotBlank(message = "Mesaj boş olamaz") @Size(max = 3000) String message) {}
