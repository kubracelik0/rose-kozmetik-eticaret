package com.rosebeauty.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ReplyRequest(
        @NotBlank(message = "Answer cannot be empty") @Size(max = 3000) String reply) {}
