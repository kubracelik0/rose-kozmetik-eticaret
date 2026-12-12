package com.rosebeauty.backend.dto;

import com.rosebeauty.backend.entity.OrderStatus;

import jakarta.validation.constraints.NotNull;

public record OrderStatusRequest(@NotNull(message = "Status is required") OrderStatus status) {}
