package com.ysa.api.dto.request;
import jakarta.validation.constraints.NotBlank;

public record ProductDependencyRequestDTO(
        @NotBlank(message = "Dependency name boş olamaz")
        String name,

        @NotBlank(message = "Dependency version boş olamaz")
        String ver,

        @NotBlank(message = "Dependency description boş olamaz")
        String desc
) {}