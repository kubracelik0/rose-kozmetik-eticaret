package com.rosebeauty.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.rosebeauty.backend.entity.ProductQuestion;

public interface ProductQuestionRepository extends JpaRepository<ProductQuestion, Long> {
    List<ProductQuestion> findByProductIdOrderByAskedAtDesc(Long productId);

    List<ProductQuestion> findByAnswerIsNullOrderByAskedAtAsc();

    List<ProductQuestion> findAllByOrderByAskedAtDesc();

    void deleteByProductId(Long productId);
}
