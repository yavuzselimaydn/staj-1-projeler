package com.ysa.api.dto.request;
import java.util.List;

public record CreateTechDTO(
        String name,
        String icon, // YENİ: İkon ismi (örn: "react")
        List<Long> categoryIds
) {}