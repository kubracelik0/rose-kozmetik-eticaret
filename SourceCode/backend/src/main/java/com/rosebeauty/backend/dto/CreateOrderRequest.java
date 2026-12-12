package com.rosebeauty.backend.dto;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

public record CreateOrderRequest(
        @NotEmpty(message = "Sepet boş olamaz") List<@Valid CartItemRequest> items,
        @Size(max = 500) String shippingAddress) {}
