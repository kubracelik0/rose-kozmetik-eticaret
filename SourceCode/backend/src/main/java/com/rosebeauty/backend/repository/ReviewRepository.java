package com.rosebeauty.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.rosebeauty.backend.dto.RatingSummary;
import com.rosebeauty.backend.entity.Review;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    @EntityGraph(attributePaths = {"user", "product"})
    List<Review> findByProductIdOrderByCreatedAtDesc(Long productId);

    @EntityGraph(attributePaths = {"user", "product"})
    List<Review> findAllByOrderByCreatedAtDesc();

    boolean existsByProductIdAndUserId(Long productId, Long userId);

    void deleteByProductId(Long productId);

    // Yorumu olan her ürünün puan ortalaması ve yorum sayısı (tek sorguda)
    @Query("""
        SELECT new com.rosebeauty.backend.dto.RatingSummary(r.product.id, AVG(r.rating), COUNT(r))
        FROM Review r GROUP BY r.product.id
        """)
    List<RatingSummary> summarizeAll();

    @Query("""
        SELECT new com.rosebeauty.backend.dto.RatingSummary(r.product.id, AVG(r.rating), COUNT(r))
        FROM Review r WHERE r.product.id = :productId GROUP BY r.product.id
        """)
    Optional<RatingSummary> summarize(@Param("productId") Long productId);
}
