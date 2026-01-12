package com.ysa.api.dto.request;

import jakarta.validation.constraints.NotBlank;

public record LoginRequestDTO(
        @NotBlank(message = "Kullanıcı adı veya e-posta boş olamaz")
        String usernameOrEmail,

        @NotBlank(message = "Şifre boş olamaz")
        String password
) {
}