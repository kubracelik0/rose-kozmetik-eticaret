package com.rosebeauty.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.rosebeauty.backend.dto.AnswerRequest;
import com.rosebeauty.backend.dto.QuestionResponse;
import com.rosebeauty.backend.security.CurrentUserService;
import com.rosebeauty.backend.service.QuestionService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/questions")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionService questionService;
    private final CurrentUserService currentUser;

    // Admin: tüm sorular. GET /api/questions?unanswered=true
    @GetMapping
    public List<QuestionResponse> list(@RequestParam(defaultValue = "false") boolean unanswered) {
        currentUser.requireAdmin();
        return questionService.findAll(unanswered);
    }

    @PutMapping("/{id}/answer")
    public QuestionResponse answer(@PathVariable Long id, @Valid @RequestBody AnswerRequest req) {
        currentUser.requireAdmin();
        return questionService.answer(id, req.answer());
    }
}
