package com.rosebeauty.backend.dto;

/** Bir ürünün puan özeti. */
public record RatingSummary(Long productId, Double average, Long count) {

    public static RatingSummary empty(Long productId) {
        return new RatingSummary(productId, 0.0, 0L);
    }

    /** Bir ondalık basamağa yuvarlanmış ortalama (ör. 4.3) */
    public double roundedAverage() {
        return average == null ? 0 : Math.round(average * 10) / 10.0;
    }
}
