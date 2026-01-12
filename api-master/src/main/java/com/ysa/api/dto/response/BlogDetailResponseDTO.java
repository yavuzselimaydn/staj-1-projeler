package com.ysa.api.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;

// Null olan alanları JSON'a koyma (örneğin bullets null ise gitmesin)
@JsonInclude(JsonInclude.Include.NON_NULL)
public record BlogDetailResponseDTO(
        Long id,
        String title,
        String category,
        String date,
        String readTime,
        String username,
        String intro,
        String short_desc,
        List<SectionDTO> sections,
        List<KeyBenefitDTO> keyBenefits
) {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    public record SectionDTO(
            String id,
            String heading,
            String type,
            String text,
            List<String> paragraphs,
            List<String> bullets
    ) {}

    public record KeyBenefitDTO(
            String title,
            String description
    ) {}
}