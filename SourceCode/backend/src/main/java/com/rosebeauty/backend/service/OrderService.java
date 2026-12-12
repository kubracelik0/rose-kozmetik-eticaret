package com.rosebeauty.backend.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.dto.CartItemRequest;
import com.rosebeauty.backend.dto.CreateOrderRequest;
import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.dto.OrderResponse;
import com.rosebeauty.backend.entity.*;
import com.rosebeauty.backend.exception.ConflictException;
import com.rosebeauty.backend.exception.ResourceNotFoundException;
import com.rosebeauty.backend.repository.OrderRepository;
import com.rosebeauty.backend.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    /** Sepetten sipariş oluşturur, stokları düşer. Stok yetmezse hiçbir şey kaydedilmez. */
    @Transactional
    public OrderResponse createOrder(AppUser user, CreateOrderRequest req) {
        // Aynı ürün sepette birden fazla satırdaysa adetleri birleştir
        Map<Long, Integer> quantities = new LinkedHashMap<>();
        for (CartItemRequest item : req.items()) {
            quantities.merge(item.productId(), item.quantity(), Integer::sum);
        }

        Order order = Order.builder()
            .user(user)
            .orderDate(LocalDateTime.now())
            .status(OrderStatus.HAZIRLANIYOR)
            .shippingAddress(req.shippingAddress())
            .total(BigDecimal.ZERO)
            .build();

        BigDecimal total = BigDecimal.ZERO;
        for (Map.Entry<Long, Integer> entry : quantities.entrySet()) {
            Product product = productRepository.findById(entry.getKey())
                .orElseThrow(() -> new ResourceNotFoundException("Ürün bulunamadı: " + entry.getKey()));
            int qty = entry.getValue();
            if (product.getStock() < qty) {
                throw new ConflictException("Yetersiz stok: " + product.getName()
                    + " (stokta " + product.getStock() + " adet var)");
            }
            product.setStock(product.getStock() - qty);

            order.addItem(OrderItem.builder()
                .product(product)
                .productName(product.getName())
                .unitPrice(product.getPrice())
                .quantity(qty)
                .build());
            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(qty)));
        }
        order.setTotal(total);
        return DtoMapper.toDto(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> findMyOrders(AppUser user) {
        return orderRepository.findByUserIdOrderByOrderDateDesc(user.getId()).stream()
            .map(DtoMapper::toDto).toList();
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> findAll() {
        return orderRepository.findAllByOrderByOrderDateDesc().stream().map(DtoMapper::toDto).toList();
    }

    @Transactional
    public OrderResponse updateStatus(Long orderId, OrderStatus status) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new ResourceNotFoundException("Sipariş bulunamadı: " + orderId));
        order.setStatus(status);
        return DtoMapper.toDto(order);
    }
}
