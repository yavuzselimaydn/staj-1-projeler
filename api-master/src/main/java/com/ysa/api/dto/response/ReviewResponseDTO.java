package com.ysa.api.dto.response;

import com.ysa.api.model.Review;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

public record ReviewResponseDTO(
        Long id,
        String username,
        Integer rating,
        String content,
        String created_at // "2025-10-20" formatında string
) {
    // Tarih formatlayıcı (yyyy-MM-dd)
    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd")
            .withZone(ZoneId.systemDefault());

    public static ReviewResponseDTO fromEntity(Review review) {
        return new ReviewResponseDTO(
                review.getId(),
                review.getUsername(),
                review.getRating(),
                review.getContent(),
                FORMATTER.format(review.getCreatedAt()) // Instant -> String dönüşümü
        );
    }
}