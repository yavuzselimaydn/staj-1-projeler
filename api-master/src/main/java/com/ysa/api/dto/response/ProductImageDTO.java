package com.ysa.api.dto.response;

import com.ysa.api.model.ProductImage;

public record ProductImageDTO(
        Long id,
        String imageUrl,
        boolean isThumbnail
) {

    public static ProductImageDTO fromEntity(ProductImage image) {
        return new ProductImageDTO(
                image.getId(),
                image.getImageUrl(),
                image.isThumbnail()
        );
    }
}