package com.ysa.api.dto.documentation;

import java.util.List;

public record DocSectionDTO(
        String title,
        List<DocItemDTO> items
) {
    public record DocItemDTO(
            String id,
            String title
    ) {}
}