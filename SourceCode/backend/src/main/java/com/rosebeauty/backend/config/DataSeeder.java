package com.rosebeauty.backend.config;

import java.math.BigDecimal;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.entity.Category;
import com.rosebeauty.backend.entity.Product;
import com.rosebeauty.backend.repository.CategoryRepository;
import com.rosebeauty.backend.repository.ProductRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/** Tablolar boşsa örnek kategori ve ürünleri ekler. */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    // Görseller ön yüzde: frontend/public/images/products/<slug>.jpg (dosya yoksa yer tutucu gösterilir)
    private static final String IMG = "/images/products/%s.jpg";

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    @Override
    @Transactional
    public void run(String... args) {
        if (categoryRepository.count() > 0) return;

        Category makeup = categoryRepository.save(Category.builder().name("Makeup").build());
        Category skincare = categoryRepository.save(Category.builder().name("Skincare").build());
        Category fragrance = categoryRepository.save(Category.builder().name("Fragrance").build());
        Category haircare = categoryRepository.save(Category.builder().name("Haircare").build());

        product(makeup, "Velvet Matte Liquid Lipstick", "Rosé Beauty", "349.90", 40, true, "velvet-matte-liquid-lipstick",
            "A weightless liquid lipstick with a soft velvet finish. Rich, long-wearing colour that stays comfortable and never dries your lips.",
            "Start at the centre of your lips and blend outward with the doe-foot applicator. Let it set for 30 seconds.");
        product(makeup, "Peach Glow Powder Blush", "Glow Lab", "289.90", 25, false, "peach-glow-powder-blush",
            "A silky powder blush that melts into skin for a natural, healthy flush with a subtle pearly glow.",
            "Smile and sweep lightly onto the apples of your cheeks, blending up toward your temples.");
        product(makeup, "Rose Gold Brush Set (7 pcs)", "Rosé Beauty", "599.00", 18, true, "rose-gold-brush-set",
            "Seven ultra-soft vegan brushes for face and eyes, with rose gold ferrules and a flawless airbrushed finish.",
            "Wash brushes weekly with mild soap and lukewarm water. Dry flat to keep their shape.");
        product(makeup, "Blushing Nudes Eyeshadow Palette", "Rosé Beauty", "549.00", 15, false, "blushing-nudes-eyeshadow-palette",
            "Twelve buttery mattes and luminous shimmers in rose, peach and nude tones for every look, day to night.",
            "Apply a matte shade to the crease, press a shimmer onto the lid and define with a deeper tone.");
        product(skincare, "Hyaluronic Cloud Cream", "Pure Skin", "429.90", 30, true, "hyaluronic-cloud-cream",
            "A whipped moisturiser with hyaluronic acid and rose extract that hydrates for 24 hours and leaves skin plump and dewy.",
            "Massage a pearl-sized amount onto clean face and neck, morning and night.");
        product(skincare, "Vitamin C Radiance Serum", "Pure Skin", "549.00", 20, false, "vitamin-c-radiance-serum",
            "A brightening serum with 15% vitamin C that evens skin tone and boosts your natural glow.",
            "Apply 3–4 drops after cleansing, before moisturiser. Always follow with SPF in the morning.");
        product(skincare, "Rose Water Toning Mist", "Botanica", "249.90", 60, false, "rose-water-toning-mist",
            "A refreshing mist of pure rose water that tightens pores, balances and preps skin for skincare.",
            "Mist over face from 20 cm after cleansing, or anytime your skin needs a refresh.");
        product(skincare, "Invisible Shield SPF 50", "Sun Care", "379.00", 35, false, "invisible-shield-spf-50",
            "A lightweight, high-protection sunscreen with no white cast, perfect under makeup.",
            "Apply generously as the last step of your morning routine. Reapply every 2 hours in the sun.");
        product(fragrance, "Pink Blossom Eau de Parfum 50 ml", "Maison Rose", "1299.00", 12, true, "pink-blossom-eau-de-parfum",
            "A romantic floral scent with peony, pink pepper and soft vanilla musk.",
            "Spray onto pulse points — wrists, neck and behind the ears. Do not rub.");
        product(fragrance, "Vanilla Dream Body Mist", "Maison Rose", "329.90", 45, false, "vanilla-dream-body-mist",
            "A light, cosy body mist of warm vanilla, sugared almond and white flowers.",
            "Mist all over the body after showering for a soft, lasting scent.");
        product(haircare, "Argan Silk Hair Oil", "Silky Hair", "299.90", 30, false, "argan-silk-hair-oil",
            "A nourishing argan oil that repairs split ends, tames frizz and adds a glossy shine.",
            "Warm 2–3 drops between your palms and smooth over damp or dry lengths and ends.");
        product(haircare, "Keratin Repair Shampoo", "Silky Hair", "259.90", 3, false, "keratin-repair-shampoo",
            "A gentle, sulfate-free shampoo with keratin that strengthens and smooths damaged hair.",
            "Massage into wet hair and scalp, rinse thoroughly. Follow with conditioner.");

        log.info("Sample data added: {} categories, {} products", categoryRepository.count(), productRepository.count());
    }

    private void product(Category category, String name, String brand, String price, int stock, boolean bestseller,
                         String imageSlug, String description, String howToUse) {
        productRepository.save(Product.builder()
            .name(name)
            .brand(brand)
            .description(description)
            .howToUse(howToUse)
            .price(new BigDecimal(price))
            .stock(stock)
            .bestseller(bestseller)
            .imageUrl(String.format(IMG, imageSlug))
            .category(category)
            .build());
    }
}
