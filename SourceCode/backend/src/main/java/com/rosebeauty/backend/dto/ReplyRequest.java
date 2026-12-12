package com.rosebeauty.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ReplyRequest(
        @NotBlank(message = "Cevap boş olamaz") @Size(max = 3000) String reply) {}
