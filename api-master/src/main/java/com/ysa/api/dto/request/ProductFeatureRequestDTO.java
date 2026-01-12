package com.ysa.api.dto.request;

import jakarta.validation.constraints.NotBlank;

public record ProductFeatureRequestDTO(
        @NotBlank(message = "Feature title boş olamaz")
        String title,

        @NotBlank(message = "Description alanı boş olamaz")
        String desc,

        @NotBlank(message = "Icon alanı boş olamaz")
        String icon
) {}