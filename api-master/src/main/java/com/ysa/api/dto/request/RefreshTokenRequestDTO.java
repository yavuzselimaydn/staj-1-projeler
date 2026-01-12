package com.ysa.api.dto.request;

import jakarta.validation.constraints.NotBlank;

public record RefreshTokenRequestDTO(
        @NotBlank(message = "Refresh token boş olamaz")
        String refreshToken

) {
}