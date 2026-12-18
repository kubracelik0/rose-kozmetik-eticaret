package com.rosebeauty.backend.dto;

import java.math.BigDecimal;

import com.rosebeauty.backend.entity.*;

/** Entity -> DTO dönüşümleri */
public final class DtoMapper {

    private DtoMapper() {}

    public static CategoryResponse toDto(Category c) {
        return new CategoryResponse(c.getId(), c.getName());
    }

    public static ProductResponse toDto(Product p, RatingSummary rating) {
        Category c = p.getCategory();
        return new ProductResponse(p.getId(), p.getName(), p.getBrand(), p.getDescription(),
            p.getPrice(), p.getStock(), p.getImageUrl(), p.getHowToUse(), Boolean.TRUE.equals(p.getBestseller()),
            c != null ? c.getId() : null, c != null ? c.getName() : null, p.getCreatedAt(),
            p.getSkinTypes().stream().sorted().toList(), rating.roundedAverage(), rating.count());
    }

    public static OrderResponse toDto(Order o) {
        return new OrderResponse(o.getId(), o.getOrderDate(), o.getTotal(), o.getStatus(),
            o.getShippingAddress(), o.getUser().getEmail(),
            o.getItems().stream().map(DtoMapper::toDto).toList());
    }

    public static OrderItemResponse toDto(OrderItem i) {
        Product p = i.getProduct();
        BigDecimal lineTotal = i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity()));
        return new OrderItemResponse(p != null ? p.getId() : null, i.getProductName(),
            p != null ? p.getImageUrl() : null, i.getUnitPrice(), i.getQuantity(), lineTotal);
    }

    public static QuestionResponse toDto(ProductQuestion q) {
        return new QuestionResponse(q.getId(), q.getProduct().getId(), q.getProduct().getName(),
            displayName(q.getUser()), q.getQuestion(), q.getAnswer(), q.getAskedAt(), q.getAnsweredAt());
    }

    public static ReviewResponse toDto(Review r, boolean verifiedBuyer) {
        return new ReviewResponse(r.getId(), r.getProduct().getId(), r.getProduct().getName(),
            r.getUser().getId(), displayName(r.getUser()), r.getRating(), r.getTitle(), r.getComment(),
            verifiedBuyer, r.getCreatedAt());
    }

    public static MessageResponse toDto(ContactMessage m) {
        return new MessageResponse(m.getId(), m.getUser().getEmail(), displayName(m.getUser()),
            m.getSubject(), m.getMessage(), m.getReply(), m.getSentAt(), m.getRepliedAt());
    }

    public static UserResponse toDto(AppUser u) {
        return new UserResponse(u.getId(), u.getFirebaseUid(), u.getEmail(), u.getDisplayName(), u.getRole(),
            u.getSkinType());
    }

    private static String displayName(AppUser u) {
        if (u.getDisplayName() != null && !u.getDisplayName().isBlank()) return u.getDisplayName();
        if (u.getEmail() != null) return u.getEmail().split("@")[0];
        return "Customer";
    }
}
