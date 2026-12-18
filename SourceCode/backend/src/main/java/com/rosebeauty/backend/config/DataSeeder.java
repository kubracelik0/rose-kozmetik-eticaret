package com.rosebeauty.backend.config;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.EnumSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.entity.*;
import com.rosebeauty.backend.repository.AppUserRepository;
import com.rosebeauty.backend.repository.CategoryRepository;
import com.rosebeauty.backend.repository.ProductRepository;
import com.rosebeauty.backend.repository.ReviewRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/** Tablolar boşsa örnek kategorileri, ürünleri, cilt tiplerini ve yorumları ekler. */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    // Görseller ön yüzde: frontend/public/images/products/<slug>.jpg (dosya yoksa yer tutucu gösterilir)
    private static final String IMG = "/images/products/%s.jpg";

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final ReviewRepository reviewRepository;
    private final AppUserRepository userRepository;

    @Override
    @Transactional
    public void run(String... args) {
        seedProducts();
        Map<String, Product> byName = productRepository.findAll().stream()
            .collect(Collectors.toMap(Product::getName, Function.identity(), (a, b) -> a, LinkedHashMap::new));
        seedSkinTypes(byName);
        seedReviews(byName);
    }

    private void seedProducts() {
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

    /** Hiçbir ürünün cilt tipi yoksa örnek makyaj ve cilt bakımı ürünlerine ekler. */
    private void seedSkinTypes(Map<String, Product> products) {
        if (products.values().stream().anyMatch(p -> !p.getSkinTypes().isEmpty())) return;
        Map<String, Set<SkinType>> types = Map.of(
            "Hyaluronic Cloud Cream", EnumSet.of(SkinType.DRY, SkinType.NORMAL, SkinType.SENSITIVE),
            "Vitamin C Radiance Serum", EnumSet.of(SkinType.OILY, SkinType.COMBINATION, SkinType.NORMAL),
            "Rose Water Toning Mist", EnumSet.of(SkinType.DRY, SkinType.COMBINATION, SkinType.SENSITIVE, SkinType.NORMAL),
            "Invisible Shield SPF 50", EnumSet.allOf(SkinType.class),
            "Velvet Matte Liquid Lipstick", EnumSet.of(SkinType.OILY, SkinType.COMBINATION, SkinType.NORMAL),
            "Peach Glow Powder Blush", EnumSet.of(SkinType.OILY, SkinType.COMBINATION),
            "Blushing Nudes Eyeshadow Palette", EnumSet.of(SkinType.OILY, SkinType.NORMAL),
            "Rose Gold Brush Set (7 pcs)", EnumSet.of(SkinType.DRY, SkinType.SENSITIVE));
        types.forEach((name, set) -> {
            Product p = products.get(name);
            if (p != null) p.getSkinTypes().addAll(set);
        });
        log.info("Skin types added to sample products");
    }

    private record SampleReview(String product, String author, int rating, int daysAgo, String title, String comment) {}

    /** Yorum tablosu boşsa örnek (demo) yorumlar ekler. Örnek kullanıcılar giriş yapamaz ve sipariş vermemiştir. */
    private void seedReviews(Map<String, Product> products) {
        if (reviewRepository.count() > 0) return;
        List<SampleReview> samples = List.of(
            new SampleReview("Velvet Matte Liquid Lipstick", "Elif K.", 5, 3, "My new everyday colour", "Super light, doesn’t dry my lips at all and survived two iced lattes."),
            new SampleReview("Velvet Matte Liquid Lipstick", "Maya S.", 4, 12, "Gorgeous shade", "Love the velvet finish. Needs a tiny touch-up after dinner, but so worth it."),
            new SampleReview("Velvet Matte Liquid Lipstick", "Zeynep A.", 5, 20, null, "Finally a matte lipstick that feels comfortable."),
            new SampleReview("Peach Glow Powder Blush", "Derya T.", 4, 6, "Soft and peachy", "Very natural flush. I build up two layers for a night out."),
            new SampleReview("Peach Glow Powder Blush", "Lina B.", 5, 15, "Glow in a pan", "The shimmer is subtle and so pretty in the sun."),
            new SampleReview("Rose Gold Brush Set (7 pcs)", "Maya S.", 5, 9, "So soft!", "They don’t shed and they look adorable on my vanity."),
            new SampleReview("Rose Gold Brush Set (7 pcs)", "Derya T.", 3, 25, "Pretty but slow to dry", "Lovely brushes, they just need a full day to dry after washing."),
            new SampleReview("Hyaluronic Cloud Cream", "Elif K.", 5, 2, "Bouncy skin", "It feels like a cloud and my dry patches are gone after a week."),
            new SampleReview("Hyaluronic Cloud Cream", "Zeynep A.", 5, 11, "Holy grail", "Light texture, no stickiness. Perfect under makeup."),
            new SampleReview("Hyaluronic Cloud Cream", "Lina B.", 4, 18, null, "Great in winter. A little rich for my T-zone in summer."),
            new SampleReview("Vitamin C Radiance Serum", "Lina B.", 5, 7, "Hello, glow", "My skin tone looks brighter and more even after three weeks."),
            new SampleReview("Vitamin C Radiance Serum", "Maya S.", 4, 16, null, "Absorbs fast. Tingles a bit on the first days."),
            new SampleReview("Rose Water Toning Mist", "Zeynep A.", 5, 5, "Garden in a bottle", "I keep one in my bag. Instantly refreshing."),
            new SampleReview("Rose Water Toning Mist", "Elif K.", 4, 22, "Lovely scent", "Very gentle on my skin, I just wish the bottle was bigger."),
            new SampleReview("Invisible Shield SPF 50", "Derya T.", 5, 8, "No white cast!", "Sits beautifully under foundation and never stings my eyes."),
            new SampleReview("Pink Blossom Eau de Parfum 50 ml", "Elif K.", 5, 4, "Compliments all day", "Soft, floral and a little sweet. It is my signature scent now."),
            new SampleReview("Pink Blossom Eau de Parfum 50 ml", "Derya T.", 4, 14, null, "Beautiful peony note. Lasts around six hours on me."),
            new SampleReview("Argan Silk Hair Oil", "Lina B.", 5, 10, "Goodbye frizz", "Two drops are enough and my hair looks so shiny."));

        Map<String, AppUser> authors = new LinkedHashMap<>();
        LocalDateTime now = LocalDateTime.now();
        for (SampleReview s : samples) {
            Product product = products.get(s.product());
            if (product == null) continue;
            AppUser author = authors.computeIfAbsent(s.author(), this::sampleUser);
            reviewRepository.save(Review.builder().product(product).user(author).rating(s.rating())
                .title(s.title()).comment(s.comment()).createdAt(now.minusDays(s.daysAgo())).build());
        }
        log.info("Sample reviews added: {}", reviewRepository.count());
    }

    private AppUser sampleUser(String name) {
        String uid = "sample-" + name.toLowerCase(Locale.ROOT).replaceAll("[^a-z]+", "");
        return userRepository.findByFirebaseUid(uid).orElseGet(() -> userRepository.save(
            AppUser.builder().firebaseUid(uid).displayName(name).role(Role.USER).build()));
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
