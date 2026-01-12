package com.ysa.api.dto.documentation;

import java.util.List;

public record DocPageDTO(
        String id,
        String title,
        String description,
        List<DocBlockDTO> blocks
) {}