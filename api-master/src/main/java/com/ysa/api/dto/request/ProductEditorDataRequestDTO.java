package com.ysa.api.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public record ProductEditorDataRequestDTO(
        @NotBlank(message = "Heading alanı boş veya sadece boşluk olamaz")
        String heading,

        @NotBlank(message = "Content alanı boş veya sadece boşluk olamaz")
        String content,

        @NotEmpty(message = "Highlights listesi boş olamaz, en az bir madde ekleyin")
        List<String> highlights,

        @Valid
        CalloutRequestDTO callout
) {
    public record CalloutRequestDTO(
            @NotBlank(message = "Callout başlığı boş olamaz")
            String title,

            @NotBlank(message = "Callout içeriği boş olamaz")
            String content,

            @NotBlank(message = "Callout ikonu boş olamaz")
            String icon,

            @NotBlank(message = "Callout rengi boş olamaz")
            String color
    ) {}
}