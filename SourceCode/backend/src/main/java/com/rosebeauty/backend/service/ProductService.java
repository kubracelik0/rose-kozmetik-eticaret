package com.rosebeauty.backend.service;

import java.util.Comparator;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.dto.ProductRequest;
import com.rosebeauty.backend.dto.ProductResponse;
import com.rosebeauty.backend.dto.RatingSummary;
import com.rosebeauty.backend.entity.Category;
import com.rosebeauty.backend.entity.Product;
import com.rosebeauty.backend.entity.SkinType;
import com.rosebeauty.backend.exception.ResourceNotFoundException;
import com.rosebeauty.backend.repository.CategoryRepository;
import com.rosebeauty.backend.repository.OrderItemRepository;
import com.rosebeauty.backend.repository.ProductQuestionRepository;
import com.rosebeauty.backend.repository.ProductRepository;
import com.rosebeauty.backend.repository.ReviewRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductQuestionRepository questionRepository;
    private final ReviewRepository reviewRepository;

    @Transactional(readOnly = true)
    public List<ProductResponse> search(Long categoryId, String q) {
        String query = (q == null || q.isBlank()) ? null : q.trim();
        return toDtos(productRepository.search(categoryId, query));
    }

    @Transactional(readOnly = true)
    public ProductResponse findById(Long id) {
        return toDto(getProduct(id));
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> lowStock(int threshold) {
        return toDtos(productRepository.findByStockLessThanEqualOrderByStockAsc(threshold));
    }

    /** Cilt testi önerileri: cilt tipine uygun, stokta olan ürünler; en yüksek puanlılar önce. */
    @Transactional(readOnly = true)
    public List<ProductResponse> recommend(SkinType skinType) {
        return toDtos(productRepository.findInStockBySkinType(skinType)).stream()
            .sorted(Comparator.comparingDouble(ProductResponse::averageRating).reversed()
                .thenComparing(Comparator.comparingLong(ProductResponse::reviewCount).reversed())
                .thenComparing(ProductResponse::id))
            .toList();
    }

    @Transactional
    public ProductResponse create(ProductRequest req) {
        Product product = new Product();
        apply(product, req);
        return toDto(productRepository.save(product));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest req) {
        Product product = getProduct(id);
        apply(product, req);
        return toDto(product);
    }

    @Transactional
    public ProductResponse updateStock(Long id, int stock) {
        Product product = getProduct(id);
        product.setStock(stock);
        return toDto(product);
    }

    @Transactional
    public void delete(Long id) {
        Product product = getProduct(id);
        // Sipariş geçmişi korunur: kalemlerde ürün adı/fiyatı zaten saklı, sadece bağlantı kaldırılır
        orderItemRepository.findByProductId(id).forEach(item -> item.setProduct(null));
        questionRepository.deleteByProductId(id);
        reviewRepository.deleteByProductId(id);
        productRepository.delete(product);
    }

    Product getProduct(Long id) {
        return productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }

    private ProductResponse toDto(Product product) {
        return DtoMapper.toDto(product,
            reviewRepository.summarize(product.getId()).orElse(RatingSummary.empty(product.getId())));
    }

    private List<ProductResponse> toDtos(List<Product> products) {
        Map<Long, RatingSummary> ratings = reviewRepository.summarizeAll().stream()
            .collect(Collectors.toMap(RatingSummary::productId, Function.identity()));
        return products.stream()
            .map(p -> DtoMapper.toDto(p, ratings.getOrDefault(p.getId(), RatingSummary.empty(p.getId()))))
            .toList();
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
        // Gönderilmediyse mevcut cilt tipleri korunur
        if (req.skinTypes() != null) product.setSkinTypes(new LinkedHashSet<>(req.skinTypes()));
    }
}
