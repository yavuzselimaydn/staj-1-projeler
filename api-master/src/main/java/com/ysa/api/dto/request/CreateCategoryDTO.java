package com.ysa.api.dto.request;
import java.util.List;

public record CreateCategoryDTO(
        String name,
        String icon, // YENİ: İkon ismi (örn: "Monitor")
        List<Long> technologyIds
) {}