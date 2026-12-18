package com.rosebeauty.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.rosebeauty.backend.entity.Product;
import com.rosebeauty.backend.entity.SkinType;

public interface ProductRepository extends JpaRepository<Product, Long> {

    // Kategori ve isim/marka araması (ikisi de isteğe bağlı)
    @EntityGraph(attributePaths = "category")
    @Query("""
        SELECT p FROM Product p
        WHERE (:categoryId IS NULL OR p.category.id = :categoryId)
          AND (:q IS NULL OR LOWER(p.name) LIKE LOWER(CONCAT('%', CAST(:q AS string), '%'))
                          OR LOWER(p.brand) LIKE LOWER(CONCAT('%', CAST(:q AS string), '%')))
        ORDER BY p.id DESC
        """)
    List<Product> search(@Param("categoryId") Long categoryId, @Param("q") String q);

    // Verilen cilt tipine uygun ve stokta olan ürünler
    @EntityGraph(attributePaths = "category")
    @Query("SELECT p FROM Product p WHERE :skinType MEMBER OF p.skinTypes AND p.stock > 0")
    List<Product> findInStockBySkinType(@Param("skinType") SkinType skinType);

    List<Product> findByStockLessThanEqualOrderByStockAsc(Integer stock);
}
