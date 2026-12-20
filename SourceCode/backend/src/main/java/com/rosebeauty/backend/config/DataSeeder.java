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

    // Görseller ön yüzde: frontend/public/images/products/<slug>.webp (dosya yoksa yer tutucu gösterilir)
    private static final String IMG = "/images/products/%s.webp";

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

        product(makeup, "Matte Revolution Lipstick – Pillow Talk", "Charlotte Tilbury", "1890.00", 32, true, "matte-revolution-lipstick",
            "The famous nude-pink lipstick with a soft matte finish. The creamy, long-wearing formula hugs your lips without feeling heavy.",
            "Start at the centre of your lips and blend outward. The square-angled tip doubles as a lip liner.");
        product(makeup, "Soft Pinch Liquid Blush", "Rare Beauty", "1650.00", 28, true, "soft-pinch-liquid-blush",
            "A weightless liquid blush that blends like a dream. One tiny dot gives you a fresh, just-pinched flush that lasts all day.",
            "Dot once or twice onto each cheek and tap in with your fingers or a brush. A little goes a long way!");
        product(makeup, "Backstage Glow Face Palette", "Dior", "2950.00", 18, false, "backstage-glow-face-palette",
            "Four glowy shades to highlight and blush in one clear little case. Wear them softly by day or build them up for a backstage-worthy glow.",
            "Sweep onto cheekbones, brow bones and the tip of your nose. Mix the shades or use a damp brush for more shine.");
        product(makeup, "Luxury Eyeshadow Palette – Pillow Talk", "Charlotte Tilbury", "3250.00", 15, false, "luxury-eyeshadow-palette-pillow-talk",
            "Four dreamy rose-gold and berry-brown shades that go from soft daytime eyes to full evening sparkle.",
            "Prime your lid with the lightest shade, define with the deeper one, then press the sparkle onto the centre with a fingertip.");
        product(skincare, "The Moisturizing Fresh Cream", "La Mer", "11900.00", 16, true, "the-moisturizing-fresh-cream",
            "A light, refreshing face cream made with La Mer’s sea kelp Miracle Broth. Skin feels soft, rested and beautifully hydrated.",
            "Warm a small amount between your fingers, then press gently into clean face and neck, morning and night.");
        product(skincare, "C-Firma Fresh Day Serum", "Drunk Elephant", "4200.00", 20, false, "c-firma-fresh-day-serum",
            "A vitamin C day serum you mix yourself, so it is fresh when it reaches your skin. With 15% L-ascorbic acid and ferulic acid for a brighter look.",
            "Mix the powder into the serum before first use. Apply one pump to clean, dry skin in the morning and follow with SPF.");
        product(skincare, "Rose Deep Hydration Facial Toner", "Fresh", "2390.00", 35, false, "rose-deep-hydration-toner",
            "An alcohol-free toner with real rose petals, rose fruit extract and hyaluronic acid. Softens skin and gets it ready for your cream.",
            "After cleansing, pour onto a cotton pad or your palms and press gently over face and neck.");
        product(skincare, "Unseen Sunscreen SPF 40", "Supergoop!", "2150.00", 40, true, "unseen-sunscreen-spf-40",
            "A totally invisible, weightless sunscreen with a velvety finish. No white cast, no shine, and it works as a makeup primer too.",
            "Apply generously as the last step of your morning routine. Reapply at least every 2 hours in the sun.");
        product(fragrance, "Miss Dior Blooming Bouquet Eau de Toilette", "Dior", "6450.00", 22, true, "miss-dior-blooming-bouquet",
            "A fresh, tender floral with peony, damask rose and soft white musk. Like a spring bouquet tied with a bow.",
            "Spray onto pulse points: wrists, neck and behind the ears. Let it dry without rubbing.");
        product(fragrance, "Coco Mademoiselle Eau de Parfum", "Chanel", "8250.00", 17, false, "coco-mademoiselle",
            "A bold yet elegant scent: sparkling orange on top, jasmine and rose at the heart, with a warm patchouli trail.",
            "Spray onto pulse points and a little on your scarf or hair for a trail that lasts.");
        product(fragrance, "Libre Eau de Parfum", "Yves Saint Laurent", "5900.00", 24, false, "libre-eau-de-parfum",
            "Lavender meets orange blossom and warm vanilla. A confident floral scent for girls who make their own rules.",
            "Spray onto wrists, neck and collarbones from about 15 cm. Layer again in the evening.");
        product(fragrance, "Cheirosa 62 Perfume Mist", "Sol de Janeiro", "1750.00", 2, true, "cheirosa-62-perfume-mist",
            "Summer in a bottle: pistachio, almond and salted caramel with a touch of vanilla. Light enough to spray all over.",
            "Mist over body, hair and clothes whenever you need a little sunshine.");
        product(haircare, "Nutritive Bain Satin Shampoo", "Kérastase", "1690.00", 30, false, "nutritive-bain-satin-shampoo",
            "A hydrating shampoo for dry hair with plant-based proteins and niacinamide. Leaves your hair soft, light and shiny.",
            "Massage into wet hair and scalp, then rinse thoroughly. Repeat if needed and follow with conditioner or a mask.");
        product(haircare, "Honey Infused Hair Oil", "Gisou", "2450.00", 26, true, "honey-infused-hair-oil",
            "A golden hair oil infused with Mirsalehi honey. Smooths frizz, adds shine and smells absolutely delicious.",
            "Warm 2–3 drops between your palms and smooth over damp or dry lengths and ends.");
        product(haircare, "No. 8 Bond Intense Moisture Mask", "Olaplex", "1590.00", 0, false, "no-8-bond-intense-moisture-mask",
            "A rich repairing mask that adds moisture, body and shine to tired, damaged hair in ten minutes.",
            "After shampooing, work one or two pumps through damp hair. Leave for 10 minutes and rinse. Use once a week.");
        product(haircare, "Leave In Conditioner", "OUAI", "1290.00", 34, false, "leave-in-conditioner",
            "A lightweight leave-in spray that detangles, tames frizz and preps your hair for heat styling.",
            "Spray evenly through towel-dried hair, comb through and style as usual. Do not rinse.");

        log.info("Sample data added: {} categories, {} products", categoryRepository.count(), productRepository.count());
    }

    /** Hiçbir ürünün cilt tipi yoksa örnek makyaj ve cilt bakımı ürünlerine ekler. */
    private void seedSkinTypes(Map<String, Product> products) {
        if (products.values().stream().anyMatch(p -> !p.getSkinTypes().isEmpty())) return;
        Map<String, Set<SkinType>> types = Map.of(
            "Matte Revolution Lipstick – Pillow Talk", EnumSet.of(SkinType.OILY, SkinType.COMBINATION, SkinType.NORMAL),
            "Soft Pinch Liquid Blush", EnumSet.of(SkinType.DRY, SkinType.NORMAL, SkinType.SENSITIVE),
            "Backstage Glow Face Palette", EnumSet.of(SkinType.DRY, SkinType.NORMAL, SkinType.COMBINATION),
            "Luxury Eyeshadow Palette – Pillow Talk", EnumSet.of(SkinType.OILY, SkinType.NORMAL),
            "The Moisturizing Fresh Cream", EnumSet.of(SkinType.COMBINATION, SkinType.NORMAL, SkinType.DRY),
            "C-Firma Fresh Day Serum", EnumSet.of(SkinType.OILY, SkinType.COMBINATION, SkinType.NORMAL),
            "Rose Deep Hydration Facial Toner", EnumSet.of(SkinType.DRY, SkinType.SENSITIVE, SkinType.NORMAL, SkinType.COMBINATION),
            "Unseen Sunscreen SPF 40", EnumSet.allOf(SkinType.class));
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
            new SampleReview("Matte Revolution Lipstick – Pillow Talk", "Elif K.", 5, 3, "My new everyday colour", "Such a pretty nude pink, and it doesn’t dry my lips at all."),
            new SampleReview("Matte Revolution Lipstick – Pillow Talk", "Maya S.", 4, 12, "Gorgeous shade", "Love the soft matte finish. Needs a tiny touch-up after dinner, but so worth it."),
            new SampleReview("Matte Revolution Lipstick – Pillow Talk", "Zeynep A.", 5, 20, null, "Finally a matte lipstick that feels comfortable."),
            new SampleReview("Soft Pinch Liquid Blush", "Derya T.", 4, 6, "One dot is enough", "Very natural flush, but start small because it is really pigmented."),
            new SampleReview("Soft Pinch Liquid Blush", "Lina B.", 5, 15, "Lasts all day", "Blends in seconds and my cheeks still look fresh in the evening."),
            new SampleReview("Backstage Glow Face Palette", "Maya S.", 5, 9, "So glowy!", "The pink shade is my favourite. It also looks adorable on my vanity."),
            new SampleReview("Backstage Glow Face Palette", "Derya T.", 3, 25, "Pretty but subtle", "Lovely shades, I just need a few layers to see them on my skin."),
            new SampleReview("The Moisturizing Fresh Cream", "Elif K.", 5, 2, "Bouncy skin", "It feels so fresh and my dry patches are gone after a week."),
            new SampleReview("The Moisturizing Fresh Cream", "Zeynep A.", 5, 11, "Holy grail", "Light texture, no stickiness. Perfect under makeup."),
            new SampleReview("The Moisturizing Fresh Cream", "Lina B.", 4, 18, null, "Beautiful cream. I save it for special days because of the price."),
            new SampleReview("C-Firma Fresh Day Serum", "Lina B.", 5, 7, "Hello, glow", "My skin looks brighter and more even after three weeks."),
            new SampleReview("C-Firma Fresh Day Serum", "Maya S.", 4, 16, null, "Absorbs fast. Tingles a bit on the first days."),
            new SampleReview("Rose Deep Hydration Facial Toner", "Zeynep A.", 5, 5, "Garden in a bottle", "There are real rose petals inside! Instantly refreshing."),
            new SampleReview("Rose Deep Hydration Facial Toner", "Elif K.", 4, 22, "Lovely scent", "Very gentle on my skin, I just wish the bottle was bigger."),
            new SampleReview("Unseen Sunscreen SPF 40", "Derya T.", 5, 8, "No white cast!", "Sits beautifully under foundation and never stings my eyes."),
            new SampleReview("Miss Dior Blooming Bouquet Eau de Toilette", "Elif K.", 5, 4, "Compliments all day", "Soft, floral and a little sweet. It is my signature scent now."),
            new SampleReview("Miss Dior Blooming Bouquet Eau de Toilette", "Derya T.", 4, 14, null, "Beautiful peony note. I reapply once in the afternoon."),
            new SampleReview("Honey Infused Hair Oil", "Lina B.", 5, 10, "Goodbye frizz", "Two drops are enough and my hair looks so shiny."));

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
