package com.rosebeauty.backend.dto;

import jakarta.validation.constraints.*;

public record ReviewRequest(
        @NotNull(message = "Please choose a star rating")
        @Min(value = 1, message = "Rating must be between 1 and 5")
        @Max(value = 5, message = "Rating must be between 1 and 5") Integer rating,
        @Size(max = 120, message = "Title can be at most 120 characters") String title,
        @NotBlank(message = "Review cannot be empty")
        @Size(max = 2000, message = "Review can be at most 2000 characters") String comment) {}
