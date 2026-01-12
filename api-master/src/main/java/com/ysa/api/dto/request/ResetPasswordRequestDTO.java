package com.ysa.api.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ResetPasswordRequestDTO(
        @NotBlank @Email
        String email,

        @NotBlank @Size(min = 6, max = 6, message = "Kod 6 haneli olmalıdır")
        String code,

        @NotBlank @Size(min = 8, message = "Yeni şifre en az 8 karakter olmalıdır")
        String newPassword
) {
}