package com.ysa.api.dto.response;

public record DocProductSelectResponseDTO(
        Long id,
        String name,
        String type,
        String version
) {}