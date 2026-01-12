package com.ysa.api.dto.response;

import com.ysa.api.model.ProductDependency;

public record ProductDependencyDTO(
        String name,
        String ver,
        String desc
) {
    public static ProductDependencyDTO fromEntity(ProductDependency dep) {
        return new ProductDependencyDTO(
                dep.getName(),
                dep.getVer(),
                dep.getDescription() // DB'de 'description', JSON'da 'desc'
        );
    }
}