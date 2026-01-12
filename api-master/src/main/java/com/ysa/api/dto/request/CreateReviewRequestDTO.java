package com.ysa.api.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateReviewRequestDTO(
        @NotNull(message = "Puan boş olamaz")
        @Min(value = 1, message = "Puan en az 1 olabilir")
        @Max(value = 5, message = "Puan en çok 5 olabilir")
        Integer rating,

        @NotBlank(message = "Yorum içeriği boş olamaz")
        String content
) {}