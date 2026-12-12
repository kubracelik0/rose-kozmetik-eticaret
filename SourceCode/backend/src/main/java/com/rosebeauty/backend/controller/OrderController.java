package com.rosebeauty.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.rosebeauty.backend.dto.CreateOrderRequest;
import com.rosebeauty.backend.dto.OrderResponse;
import com.rosebeauty.backend.dto.OrderStatusRequest;
import com.rosebeauty.backend.security.CurrentUserService;
import com.rosebeauty.backend.service.OrderService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final CurrentUserService currentUser;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse create(@Valid @RequestBody CreateOrderRequest req) {
        return orderService.createOrder(currentUser.requireUser(), req);
    }

    @GetMapping("/my")
    public List<OrderResponse> myOrders() {
        return orderService.findMyOrders(currentUser.requireUser());
    }

    // Admin: tüm siparişler
    @GetMapping
    public List<OrderResponse> all() {
        currentUser.requireAdmin();
        return orderService.findAll();
    }

    @PatchMapping("/{id}/status")
    public OrderResponse updateStatus(@PathVariable Long id, @Valid @RequestBody OrderStatusRequest req) {
        currentUser.requireAdmin();
        return orderService.updateStatus(id, req.status());
    }
}
