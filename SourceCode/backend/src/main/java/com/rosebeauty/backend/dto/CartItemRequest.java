package com.rosebeauty.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record CartItemRequest(
        @NotNull(message = "Ürün seçilmelidir") Long productId,
        @NotNull @Min(value = 1, message = "Adet en az 1 olmalı") Integer quantity) {}
