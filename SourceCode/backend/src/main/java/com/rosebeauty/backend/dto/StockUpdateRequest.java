package com.rosebeauty.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record StockUpdateRequest(
        @NotNull(message = "Stok zorunludur") @Min(value = 0, message = "Stok negatif olamaz") Integer stock) {}
