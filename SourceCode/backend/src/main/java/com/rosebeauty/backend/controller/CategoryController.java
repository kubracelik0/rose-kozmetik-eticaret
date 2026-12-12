package com.rosebeauty.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.rosebeauty.backend.dto.CategoryResponse;
import com.rosebeauty.backend.service.CategoryService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public List<CategoryResponse> list() {
        return categoryService.findAll();
    }
}
