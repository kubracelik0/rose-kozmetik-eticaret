package com.rosebeauty.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.dto.CategoryResponse;
import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.repository.CategoryRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    @Transactional(readOnly = true)
    public List<CategoryResponse> findAll() {
        return categoryRepository.findAllByOrderByNameAsc().stream().map(DtoMapper::toDto).toList();
    }
}
