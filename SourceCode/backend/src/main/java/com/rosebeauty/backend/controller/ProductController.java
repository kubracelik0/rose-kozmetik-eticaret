package com.rosebeauty.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.rosebeauty.backend.dto.*;
import com.rosebeauty.backend.entity.SkinType;
import com.rosebeauty.backend.security.CurrentUserService;
import com.rosebeauty.backend.service.ProductService;
import com.rosebeauty.backend.service.QuestionService;
import com.rosebeauty.backend.service.ReviewService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final QuestionService questionService;
    private final ReviewService reviewService;
    private final CurrentUserService currentUser;

    // GET /api/products?categoryId=1&q=ruj
    @GetMapping
    public List<ProductResponse> list(@RequestParam(required = false) Long categoryId,
                                      @RequestParam(required = false) String q) {
        return productService.search(categoryId, q);
    }

    // Cilt testi önerileri. GET /api/products/recommendations?skinType=DRY
    @GetMapping("/recommendations")
    public List<ProductResponse> recommendations(@RequestParam SkinType skinType) {
        return productService.recommend(skinType);
    }

    @GetMapping("/{id}")
    public ProductResponse get(@PathVariable Long id) {
        return productService.findById(id);
    }

    // Admin: stoğu azalan ürünler. GET /api/products/low-stock?threshold=5
    @GetMapping("/low-stock")
    public List<ProductResponse> lowStock(@RequestParam(defaultValue = "5") int threshold) {
        currentUser.requireAdmin();
        return productService.lowStock(threshold);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductResponse create(@Valid @RequestBody ProductRequest req) {
        currentUser.requireAdmin();
        return productService.create(req);
    }

    @PutMapping("/{id}")
    public ProductResponse update(@PathVariable Long id, @Valid @RequestBody ProductRequest req) {
        currentUser.requireAdmin();
        return productService.update(id, req);
    }

    @PatchMapping("/{id}/stock")
    public ProductResponse updateStock(@PathVariable Long id, @Valid @RequestBody StockUpdateRequest req) {
        currentUser.requireAdmin();
        return productService.updateStock(id, req.stock());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        currentUser.requireAdmin();
        productService.delete(id);
    }

    // ---- Ürün soru-cevap ----

    @GetMapping("/{id}/questions")
    public List<QuestionResponse> questions(@PathVariable Long id) {
        return questionService.findByProduct(id);
    }

    @PostMapping("/{id}/questions")
    @ResponseStatus(HttpStatus.CREATED)
    public QuestionResponse ask(@PathVariable Long id, @Valid @RequestBody QuestionRequest req) {
        return questionService.ask(currentUser.requireUser(), id, req.question());
    }

    // ---- Yorumlar ve puanlar ----

    @GetMapping("/{id}/reviews")
    public ProductReviewsResponse reviews(@PathVariable Long id) {
        return reviewService.findByProduct(id);
    }

    @PostMapping("/{id}/reviews")
    @ResponseStatus(HttpStatus.CREATED)
    public ReviewResponse review(@PathVariable Long id, @Valid @RequestBody ReviewRequest req) {
        return reviewService.create(currentUser.requireUser(), id, req);
    }
}
