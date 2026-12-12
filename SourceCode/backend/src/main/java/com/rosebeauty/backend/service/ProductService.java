package com.rosebeauty.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.dto.ProductRequest;
import com.rosebeauty.backend.dto.ProductResponse;
import com.rosebeauty.backend.entity.Category;
import com.rosebeauty.backend.entity.Product;
import com.rosebeauty.backend.exception.ResourceNotFoundException;
import com.rosebeauty.backend.repository.CategoryRepository;
import com.rosebeauty.backend.repository.OrderItemRepository;
import com.rosebeauty.backend.repository.ProductQuestionRepository;
import com.rosebeauty.backend.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductQuestionRepository questionRepository;

    @Transactional(readOnly = true)
    public List<ProductResponse> search(Long categoryId, String q) {
        String query = (q == null || q.isBlank()) ? null : q.trim();
        return productRepository.search(categoryId, query).stream().map(DtoMapper::toDto).toList();
    }

    @Transactional(readOnly = true)
    public ProductResponse findById(Long id) {
        return DtoMapper.toDto(getProduct(id));
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> lowStock(int threshold) {
        return productRepository.findByStockLessThanEqualOrderByStockAsc(threshold).stream()
            .map(DtoMapper::toDto).toList();
    }

    @Transactional
    public ProductResponse create(ProductRequest req) {
        Product product = new Product();
        apply(product, req);
        return DtoMapper.toDto(productRepository.save(product));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest req) {
        Product product = getProduct(id);
        apply(product, req);
        return DtoMapper.toDto(product);
    }

    @Transactional
    public ProductResponse updateStock(Long id, int stock) {
        Product product = getProduct(id);
        product.setStock(stock);
        return DtoMapper.toDto(product);
    }

    @Transactional
    public void delete(Long id) {
        Product product = getProduct(id);
        // Sipariş geçmişi korunur: kalemlerde ürün adı/fiyatı zaten saklı, sadece bağlantı kaldırılır
        orderItemRepository.findByProductId(id).forEach(item -> item.setProduct(null));
        questionRepository.deleteByProductId(id);
        productRepository.delete(product);
    }

    Product getProduct(Long id) {
        return productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }

    private void apply(Product product, ProductRequest req) {
        Category category = categoryRepository.findById(req.categoryId())
            .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + req.categoryId()));
        product.setName(req.name().trim());
        product.setBrand(req.brand());
        product.setDescription(req.description());
        product.setPrice(req.price());
        product.setStock(req.stock());
        product.setImageUrl(req.imageUrl());
        product.setHowToUse(req.howToUse());
        product.setBestseller(Boolean.TRUE.equals(req.bestseller()));
        product.setCategory(category);
    }
}
