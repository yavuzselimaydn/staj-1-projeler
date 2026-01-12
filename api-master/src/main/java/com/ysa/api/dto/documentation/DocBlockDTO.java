package com.ysa.api.dto.documentation;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record DocBlockDTO(
        String type,
        Object content,
        String title,
        String variant
) {}