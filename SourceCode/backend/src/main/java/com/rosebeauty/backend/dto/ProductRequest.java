package com.rosebeauty.backend.dto;

import java.math.BigDecimal;
import java.util.Set;

import com.rosebeauty.backend.entity.SkinType;

import jakarta.validation.constraints.*;

public record ProductRequest(
        @NotBlank(message = "Product name cannot be empty") @Size(max = 150) String name,
        @Size(max = 100) String brand,
        @Size(max = 2000) String description,
        @NotNull(message = "Price is required") @DecimalMin(value = "0.01", message = "Price must be greater than 0") BigDecimal price,
        @NotNull(message = "Stock is required") @Min(value = 0, message = "Stock cannot be negative") Integer stock,
        @Size(max = 500) String imageUrl,
        @Size(max = 2000) String howToUse,
        Boolean bestseller,
        @NotNull(message = "Category is required") Long categoryId,
        Set<SkinType> skinTypes) {}
