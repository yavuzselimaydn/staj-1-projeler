package com.ysa.api.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.util.List;

public record ProductTechDetailsRequestDTO(
        @Valid List<ProductRequirementRequestDTO> requirements,
        @Valid List<ProductDependencyRequestDTO> dependencies,

        @NotBlank(message = "Dosya ağacı (File tree) boş olamaz")
        String file_tree
) {}