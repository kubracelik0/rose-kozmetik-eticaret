package com.rosebeauty.backend.service;

import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.dto.ProductReviewsResponse;
import com.rosebeauty.backend.dto.RatingSummary;
import com.rosebeauty.backend.dto.ReviewRequest;
import com.rosebeauty.backend.dto.ReviewResponse;
import com.rosebeauty.backend.entity.AppUser;
import com.rosebeauty.backend.entity.Review;
import com.rosebeauty.backend.entity.Role;
import com.rosebeauty.backend.exception.ConflictException;
import com.rosebeauty.backend.exception.ForbiddenException;
import com.rosebeauty.backend.exception.ResourceNotFoundException;
import com.rosebeauty.backend.repository.OrderItemRepository;
import com.rosebeauty.backend.repository.ReviewRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private static final String ALREADY_REVIEWED = "You have already reviewed this product";

    private final ReviewRepository reviewRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductService productService;

    @Transactional(readOnly = true)
    public ProductReviewsResponse findByProduct(Long productId) {
        productService.getProduct(productId);
        List<Review> reviews = reviewRepository.findByProductIdOrderByCreatedAtDesc(productId);

        Map<Integer, Long> distribution = new LinkedHashMap<>();
        for (int star = 5; star >= 1; star--) distribution.put(star, 0L);
        reviews.forEach(r -> distribution.merge(r.getRating(), 1L, Long::sum));

        RatingSummary summary = reviewRepository.summarize(productId).orElse(RatingSummary.empty(productId));
        Set<Long> buyers = buyersOf(productId);
        return new ProductReviewsResponse(summary.roundedAverage(), summary.count(), distribution,
            reviews.stream().map(r -> DtoMapper.toDto(r, buyers.contains(r.getUser().getId()))).toList());
    }

    @Transactional(readOnly = true)
    public List<ReviewResponse> findAll() {
        Map<Long, Set<Long>> buyers = new HashMap<>();
        return reviewRepository.findAllByOrderByCreatedAtDesc().stream()
            .map(r -> DtoMapper.toDto(r, buyers.computeIfAbsent(r.getProduct().getId(), this::buyersOf)
                .contains(r.getUser().getId())))
            .toList();
    }

    @Transactional
    public ReviewResponse create(AppUser user, Long productId, ReviewRequest req) {
        if (reviewRepository.existsByProductIdAndUserId(productId, user.getId())) {
            throw new ConflictException(ALREADY_REVIEWED);
        }
        Review review = Review.builder().product(productService.getProduct(productId)).user(user).build();
        apply(review, req);
        try {
            reviewRepository.saveAndFlush(review);
        } catch (DataIntegrityViolationException e) {
            // Aynı anda iki istek gelirse veritabanındaki unique kısıtı devreye girer
            throw new ConflictException(ALREADY_REVIEWED);
        }
        return toDto(review);
    }

    @Transactional
    public ReviewResponse update(AppUser user, Long reviewId, ReviewRequest req) {
        Review review = getReview(reviewId);
        if (!isOwner(review, user)) throw new ForbiddenException("You can only edit your own review");
        apply(review, req);
        return toDto(review);
    }

    /** Yorumu sahibi ya da admin silebilir. */
    @Transactional
    public void delete(AppUser user, Long reviewId) {
        Review review = getReview(reviewId);
        if (!isOwner(review, user) && user.getRole() != Role.ADMIN) {
            throw new ForbiddenException("You can only delete your own review");
        }
        reviewRepository.delete(review);
    }

    private Review getReview(Long id) {
        return reviewRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Review not found: " + id));
    }

    private Set<Long> buyersOf(Long productId) {
        return new HashSet<>(orderItemRepository.findBuyerIds(productId));
    }

    private ReviewResponse toDto(Review review) {
        return DtoMapper.toDto(review, buyersOf(review.getProduct().getId()).contains(review.getUser().getId()));
    }

    private static boolean isOwner(Review review, AppUser user) {
        return review.getUser().getId().equals(user.getId());
    }

    private static void apply(Review review, ReviewRequest req) {
        review.setRating(req.rating());
        review.setTitle(req.title() == null || req.title().isBlank() ? null : req.title().trim());
        review.setComment(req.comment().trim());
    }
}
