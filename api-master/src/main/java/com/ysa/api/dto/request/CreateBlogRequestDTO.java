package com.ysa.api.dto.request;

import com.ysa.api.model.enums.BlogCategory;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record CreateBlogRequestDTO(
        @NotBlank String title,
        @NotNull BlogCategory category,
        @NotBlank String username, // Yazar adı
        @NotBlank String date,     // "Oct 12, 2023"
        @NotBlank String short_desc,
        @NotBlank String readTime,
        @NotBlank String intro,

        @Valid List<BlogSectionRequestDTO> sections,
        @Valid List<BlogKeyBenefitRequestDTO> keyBenefits
) {}