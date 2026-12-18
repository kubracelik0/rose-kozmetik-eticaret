package com.rosebeauty.backend;

import static org.hamcrest.Matchers.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.RequestPostProcessor;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.entity.*;
import com.rosebeauty.backend.repository.*;

/** Yorum ve cilt tipi uç noktaları. Her test sonunda veritabanı değişiklikleri geri alınır. */
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class ReviewAndSkinTypeApiTests {

    private static final String REVIEWS = "/api/products/{id}/reviews";

    @Autowired MockMvc mvc;
    @Autowired ProductRepository products;
    @Autowired AppUserRepository users;
    @Autowired OrderRepository orders;
    @Autowired ReviewRepository reviews;

    Product product;

    @BeforeEach
    void setUp() {
        product = products.saveAndFlush(Product.builder().name("Test Cream").price(BigDecimal.TEN).stock(5).build());
    }

    private static RequestPostProcessor user(String uid) {
        return jwt().jwt(j -> j.subject(uid).claim("email", uid + "@example.com"));
    }

    private static RequestPostProcessor admin() {
        return jwt().jwt(j -> j.subject("test-admin").claim("email", "admin@rosebeauty.com"));
    }

    private static String body(int rating, String comment) {
        return "{\"rating\":%d,\"title\":\"Nice\",\"comment\":\"%s\"}".formatted(rating, comment);
    }

    private void review(String uid, int rating, int expectedStatus) throws Exception {
        mvc.perform(post(REVIEWS, product.getId()).with(user(uid))
                .contentType(MediaType.APPLICATION_JSON).content(body(rating, "Really lovely")))
            .andExpect(status().is(expectedStatus));
    }

    private Long firstReviewId() {
        return reviews.findByProductIdOrderByCreatedAtDesc(product.getId()).getFirst().getId();
    }

    @Test
    void reviewsUpdateAverageAndDistribution() throws Exception {
        review("test-a", 5, 201);
        review("test-b", 4, 201);
        review("test-c", 4, 201);
        mvc.perform(get(REVIEWS, product.getId()))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.averageRating").value(4.3))
            .andExpect(jsonPath("$.reviewCount").value(3))
            .andExpect(jsonPath("$.distribution['4']").value(2))
            .andExpect(jsonPath("$.distribution['1']").value(0))
            .andExpect(jsonPath("$.reviews", hasSize(3)));
        mvc.perform(get("/api/products/{id}", product.getId()))
            .andExpect(jsonPath("$.averageRating").value(4.3))
            .andExpect(jsonPath("$.reviewCount").value(3));
    }

    @Test
    void secondReviewForSameProductIsConflict() throws Exception {
        review("test-a", 5, 201);
        review("test-a", 3, 409);
    }

    @Test
    void invalidRatingAndAnonymousAreRejected() throws Exception {
        review("test-a", 6, 400);
        review("test-a", 0, 400);
        mvc.perform(post(REVIEWS, product.getId())
                .contentType(MediaType.APPLICATION_JSON).content(body(5, "Hi")))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void onlyOwnerEditsAndOwnerOrAdminDeletes() throws Exception {
        review("test-a", 5, 201);
        Long id = firstReviewId();
        mvc.perform(put("/api/reviews/{id}", id).with(user("test-b"))
            .contentType(MediaType.APPLICATION_JSON).content(body(1, "Not mine"))).andExpect(status().isForbidden());
        mvc.perform(delete("/api/reviews/{id}", id).with(user("test-b"))).andExpect(status().isForbidden());
        mvc.perform(put("/api/reviews/{id}", id).with(user("test-a"))
                .contentType(MediaType.APPLICATION_JSON).content(body(3, "Changed my mind")))
            .andExpect(status().isOk()).andExpect(jsonPath("$.rating").value(3));
        mvc.perform(delete("/api/reviews/{id}", id).with(user("test-a"))).andExpect(status().isNoContent());

        review("test-a", 2, 201);
        mvc.perform(get("/api/reviews").with(user("test-a"))).andExpect(status().isForbidden());
        mvc.perform(get("/api/reviews").with(admin())).andExpect(status().isOk());
        mvc.perform(delete("/api/reviews/{id}", firstReviewId()).with(admin())).andExpect(status().isNoContent());
    }

    @Test
    void verifiedBuyerOnlyWithAnOrderThatWasNotCancelled() throws Exception {
        review("test-a", 5, 201);
        Order order = Order.builder().user(users.findByFirebaseUid("test-a").orElseThrow())
            .orderDate(LocalDateTime.now()).total(BigDecimal.TEN).status(OrderStatus.CANCELLED).build();
        order.addItem(OrderItem.builder().product(product).productName("Test Cream")
            .unitPrice(BigDecimal.TEN).quantity(1).build());
        orders.saveAndFlush(order);
        mvc.perform(get(REVIEWS, product.getId())).andExpect(jsonPath("$.reviews[0].verifiedBuyer").value(false));
        order.setStatus(OrderStatus.DELIVERED);
        orders.saveAndFlush(order);
        mvc.perform(get(REVIEWS, product.getId())).andExpect(jsonPath("$.reviews[0].verifiedBuyer").value(true));
    }

    @Test
    void deletingAProductDeletesItsReviews() throws Exception {
        review("test-a", 5, 201);
        mvc.perform(delete("/api/products/{id}", product.getId()).with(admin())).andExpect(status().isNoContent());
        mvc.perform(get(REVIEWS, product.getId())).andExpect(status().isNotFound());
    }

    @Test
    void recommendationsMatchSkinTypeAndStock() throws Exception {
        String url = "/api/products/recommendations";
        product.getSkinTypes().add(SkinType.DRY);
        products.saveAndFlush(product);
        mvc.perform(get(url).param("skinType", "DRY"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[*].name", hasItem("Test Cream")))
            .andExpect(jsonPath("$[*].skinTypes", everyItem(hasItem("DRY"))));
        mvc.perform(get(url).param("skinType", "OILY")).andExpect(jsonPath("$[*].name", not(hasItem("Test Cream"))));
        product.setStock(0);
        products.saveAndFlush(product);
        mvc.perform(get(url).param("skinType", "DRY")).andExpect(jsonPath("$[*].name", not(hasItem("Test Cream"))));
        mvc.perform(get(url).param("skinType", "PURPLE")).andExpect(status().isBadRequest());
        mvc.perform(get(url)).andExpect(status().isBadRequest());
    }

    @Test
    void skinTypeIsSavedToProfile() throws Exception {
        mvc.perform(put("/api/users/me/skin-type").with(user("test-a"))
                .contentType(MediaType.APPLICATION_JSON).content("{\"skinType\":\"SENSITIVE\"}"))
            .andExpect(status().isOk());
        mvc.perform(get("/api/users/me").with(user("test-a"))).andExpect(jsonPath("$.skinType").value("SENSITIVE"));
        mvc.perform(put("/api/users/me/skin-type").with(user("test-a"))
            .contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isBadRequest());
    }
}
