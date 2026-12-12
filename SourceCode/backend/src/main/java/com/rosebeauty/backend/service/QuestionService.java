package com.rosebeauty.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.dto.QuestionResponse;
import com.rosebeauty.backend.entity.AppUser;
import com.rosebeauty.backend.entity.ProductQuestion;
import com.rosebeauty.backend.exception.ResourceNotFoundException;
import com.rosebeauty.backend.repository.ProductQuestionRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class QuestionService {

    private final ProductQuestionRepository questionRepository;
    private final ProductService productService;

    @Transactional(readOnly = true)
    public List<QuestionResponse> findByProduct(Long productId) {
        productService.getProduct(productId);
        return questionRepository.findByProductIdOrderByAskedAtDesc(productId).stream()
            .map(DtoMapper::toDto).toList();
    }

    @Transactional(readOnly = true)
    public List<QuestionResponse> findAll(boolean onlyUnanswered) {
        List<ProductQuestion> list = onlyUnanswered
            ? questionRepository.findByAnswerIsNullOrderByAskedAtAsc()
            : questionRepository.findAllByOrderByAskedAtDesc();
        return list.stream().map(DtoMapper::toDto).toList();
    }

    @Transactional
    public QuestionResponse ask(AppUser user, Long productId, String question) {
        ProductQuestion q = ProductQuestion.builder()
            .product(productService.getProduct(productId))
            .user(user)
            .question(question.trim())
            .askedAt(LocalDateTime.now())
            .build();
        return DtoMapper.toDto(questionRepository.save(q));
    }

    @Transactional
    public QuestionResponse answer(Long questionId, String answer) {
        ProductQuestion q = questionRepository.findById(questionId)
            .orElseThrow(() -> new ResourceNotFoundException("Question not found: " + questionId));
        q.setAnswer(answer.trim());
        q.setAnsweredAt(LocalDateTime.now());
        return DtoMapper.toDto(q);
    }
}
