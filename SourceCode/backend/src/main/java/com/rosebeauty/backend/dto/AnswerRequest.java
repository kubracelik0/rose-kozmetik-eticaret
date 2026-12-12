package com.rosebeauty.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AnswerRequest(
        @NotBlank(message = "Answer cannot be empty") @Size(max = 2000) String answer) {}
