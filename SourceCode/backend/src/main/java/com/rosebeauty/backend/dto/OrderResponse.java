package com.rosebeauty.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import com.rosebeauty.backend.entity.OrderStatus;

public record OrderResponse(
        Long id,
        LocalDateTime orderDate,
        BigDecimal total,
        OrderStatus status,
        String shippingAddress,
        String customerEmail,
        List<OrderItemResponse> items) {}
