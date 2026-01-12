package com.ysa.api.dto.response;

import com.ysa.api.model.Review;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

public record AdminReviewResponseDTO(
        Long id,
        String username,
        Integer rating,
        String content,
        String created_at,
        Long product_id,
        String product_name
) {
    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd")
            .withZone(ZoneId.systemDefault());

    public static AdminReviewResponseDTO fromEntity(Review review) {
        return new AdminReviewResponseDTO(
                review.getId(),
                review.getUsername(),
                review.getRating(),
                review.getContent(),
                FORMATTER.format(review.getCreatedAt()),
                review.getProduct().getId(),
                review.getProduct().getTitle()
        );
    }
}