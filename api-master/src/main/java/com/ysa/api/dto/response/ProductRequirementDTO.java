package com.ysa.api.dto.response;

import com.ysa.api.model.ProductRequirement;

public record ProductRequirementDTO(
        String label,
        String value
) {
    public static ProductRequirementDTO fromEntity(ProductRequirement req) {
        return new ProductRequirementDTO(req.getLabel(), req.getValue());
    }
}