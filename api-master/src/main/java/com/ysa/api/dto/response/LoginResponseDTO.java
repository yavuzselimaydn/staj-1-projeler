package com.ysa.api.dto.response;

public record LoginResponseDTO(
        String accessToken,
        String refreshToken,
        Long accessTokenExpiresAt,
        String username
) {
}