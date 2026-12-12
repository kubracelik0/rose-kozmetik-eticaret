package com.rosebeauty.backend.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.*;

public record ProductRequest(
        @NotBlank(message = "Ürün adı boş olamaz") @Size(max = 150) String name,
        @Size(max = 100) String brand,
        @Size(max = 2000) String description,
        @NotNull(message = "Fiyat zorunludur") @DecimalMin(value = "0.01", message = "Fiyat 0'dan büyük olmalı") BigDecimal price,
        @NotNull(message = "Stok zorunludur") @Min(value = 0, message = "Stok negatif olamaz") Integer stock,
        @Size(max = 500) String imageUrl,
        @NotNull(message = "Kategori seçilmelidir") Long categoryId) {}
