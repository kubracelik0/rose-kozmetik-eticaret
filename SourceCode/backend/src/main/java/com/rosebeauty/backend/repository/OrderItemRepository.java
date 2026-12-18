package com.rosebeauty.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.rosebeauty.backend.entity.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByProductId(Long productId);

    // Ürünü satın almış kullanıcılar (iptal edilen siparişler sayılmaz)
    @Query("""
        SELECT DISTINCT i.order.user.id FROM OrderItem i
        WHERE i.product.id = :productId
          AND i.order.status <> com.rosebeauty.backend.entity.OrderStatus.CANCELLED
        """)
    List<Long> findBuyerIds(@Param("productId") Long productId);
}
