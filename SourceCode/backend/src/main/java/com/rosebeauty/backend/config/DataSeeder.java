package com.rosebeauty.backend.config;

import java.math.BigDecimal;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.entity.AppUser;
import com.rosebeauty.backend.entity.Category;
import com.rosebeauty.backend.entity.Product;
import com.rosebeauty.backend.entity.Role;
import com.rosebeauty.backend.repository.AppUserRepository;
import com.rosebeauty.backend.repository.CategoryRepository;
import com.rosebeauty.backend.repository.ProductRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/** Tablolar boşsa örnek kategori, ürün ve bir admin kullanıcısı ekler. */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final AppUserRepository userRepository;

    // TODO (Firebase): admin kullanıcısının gerçek Firebase UID'si buraya yazılacak
    @Value("${app.seed.admin-uid}")
    private String adminUid;

    @Value("${app.seed.admin-email}")
    private String adminEmail;

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.findByFirebaseUid(adminUid).isEmpty()) {
            userRepository.save(AppUser.builder()
                .firebaseUid(adminUid).email(adminEmail).displayName("Admin").role(Role.ADMIN).build());
            log.info("Admin kullanıcısı eklendi: {}", adminEmail);
        }

        if (categoryRepository.count() > 0) return;

        Map<String, Category> c = Map.of(
            "makyaj", categoryRepository.save(Category.builder().name("Makyaj").build()),
            "cilt", categoryRepository.save(Category.builder().name("Cilt Bakımı").build()),
            "parfum", categoryRepository.save(Category.builder().name("Parfüm").build()),
            "sac", categoryRepository.save(Category.builder().name("Saç Bakımı").build()));

        product("Mat Likit Ruj - Gül Kurusu", "Rosé Beauty", "Gün boyu kalıcı, dudakları kurutmayan mat likit ruj.", "249.90", 40, "Ruj", c.get("makyaj"));
        product("Işıltılı Allık - Şeftali", "Glow Lab", "Yanaklara doğal ve sağlıklı bir ışıltı veren pudra allık.", "189.90", 25, "Allik", c.get("makyaj"));
        product("Hacim Veren Maskara", "Lash Love", "Kirpiklere yoğun hacim ve uzunluk kazandıran, topaklanmayan formül.", "219.50", 50, "Maskara", c.get("makyaj"));
        product("Pembe Far Paleti (12 Renk)", "Rosé Beauty", "Mat ve simli tonlardan oluşan 12 renkli pembe far paleti.", "399.00", 15, "Far+Paleti", c.get("makyaj"));
        product("Hyaluronik Asitli Nemlendirici", "Pure Skin", "Cildi 24 saat nemlendiren, hafif dokulu yüz kremi.", "329.90", 30, "Nemlendirici", c.get("cilt"));
        product("C Vitamini Serum", "Pure Skin", "Cilt tonunu eşitleyen, aydınlatıcı C vitamini serumu.", "449.00", 20, "Serum", c.get("cilt"));
        product("Gül Suyu Tonik", "Botanica", "Gözenekleri sıkılaştıran ve cildi ferahlatan doğal gül suyu.", "149.90", 60, "Tonik", c.get("cilt"));
        product("SPF 50 Güneş Kremi", "Sun Care", "Yüksek korumalı, beyaz iz bırakmayan güneş kremi.", "279.00", 35, "SPF+50", c.get("cilt"));
        product("Pink Blossom Eau de Parfum 50 ml", "Maison Rose", "Şakayık ve vanilya notalarıyla çiçeksi, tatlı bir koku.", "899.00", 12, "Parfum", c.get("parfum"));
        product("Vanilla Dream Vücut Spreyi", "Maison Rose", "Hafif ve kalıcı vanilya kokulu vücut spreyi.", "229.90", 45, "Vucut+Spreyi", c.get("parfum"));
        product("Argan Yağlı Saç Bakım Yağı", "Silky Hair", "Saç uçlarını onaran, parlaklık veren argan yağı.", "199.90", 30, "Sac+Yagi", c.get("sac"));
        product("Keratin Onarıcı Şampuan", "Silky Hair", "Yıpranmış saçlar için keratin içerikli onarıcı şampuan.", "159.90", 3, "Sampuan", c.get("sac"));

        log.info("Örnek veriler eklendi: {} kategori, {} ürün", categoryRepository.count(), productRepository.count());
    }

    private void product(String name, String brand, String desc, String price, int stock, String imgText, Category category) {
        productRepository.save(Product.builder()
            .name(name)
            .brand(brand)
            .description(desc)
            .price(new BigDecimal(price))
            .stock(stock)
            .imageUrl("https://placehold.co/600x600/F8BBD0/B0126A?text=" + imgText)
            .category(category)
            .build());
    }
}
