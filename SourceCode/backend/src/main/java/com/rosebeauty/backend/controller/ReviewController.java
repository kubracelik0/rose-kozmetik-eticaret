package com.rosebeauty.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.rosebeauty.backend.dto.ReviewRequest;
import com.rosebeauty.backend.dto.ReviewResponse;
import com.rosebeauty.backend.security.CurrentUserService;
import com.rosebeauty.backend.service.ReviewService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;
    private final CurrentUserService currentUser;

    // Admin: tüm yorumlar
    @GetMapping
    public List<ReviewResponse> list() {
        currentUser.requireAdmin();
        return reviewService.findAll();
    }

    // Kullanıcı kendi yorumunu düzenler
    @PutMapping("/{id}")
    public ReviewResponse update(@PathVariable Long id, @Valid @RequestBody ReviewRequest req) {
        return reviewService.update(currentUser.requireUser(), id, req);
    }

    // Kullanıcı kendi yorumunu, admin her yorumu silebilir
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        reviewService.delete(currentUser.requireUser(), id);
    }
}
