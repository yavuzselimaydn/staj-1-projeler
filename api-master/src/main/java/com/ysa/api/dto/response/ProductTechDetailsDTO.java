package com.ysa.api.dto.response;

import com.ysa.api.model.Product;
import java.util.List;
import java.util.stream.Collectors;

public record ProductTechDetailsDTO(
        List<ProductRequirementDTO> requirements,
        List<ProductDependencyDTO> dependencies,
        String file_tree
) {
    public static ProductTechDetailsDTO fromProduct(Product product) {
        return new ProductTechDetailsDTO(
                product.getRequirements().stream().map(ProductRequirementDTO::fromEntity).collect(Collectors.toList()),
                product.getDependencies().stream().map(ProductDependencyDTO::fromEntity).collect(Collectors.toList()),
                product.getFileTree()
        );
    }
}