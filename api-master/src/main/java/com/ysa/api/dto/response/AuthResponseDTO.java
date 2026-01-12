package com.ysa.api.dto.response;

public record AuthResponseDTO(
        String accessToken,
        String refreshToken,
        Long accessTokenExpiresAt
) {
}