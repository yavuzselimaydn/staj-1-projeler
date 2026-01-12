package com.ysa.api.dto.response;

import com.ysa.api.model.ProductFeature;

public record ProductFeatureDTO(
        String title,
        String desc, // JSON'da "desc" istemiştin
        String icon
) {
    public static ProductFeatureDTO fromEntity(ProductFeature feature) {
        return new ProductFeatureDTO(
                feature.getTitle(),
                feature.getDescription(), // DB'de 'description'
                feature.getIcon()
        );
    }
}