package com.ysa.api.dto.request;

import jakarta.validation.constraints.NotBlank;

public record ProductRequirementRequestDTO(
        @NotBlank(message = "Requirement label boş olamaz")
        String label,

        @NotBlank(message = "Requirement value boş olamaz")
        String value
) {}