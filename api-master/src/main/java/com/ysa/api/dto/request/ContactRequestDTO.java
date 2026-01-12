package com.ysa.api.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequestDTO(
        @NotBlank(message = "Ad alanı boş olamaz")
        String first_name,

        @NotBlank(message = "Soyad alanı boş olamaz")
        String last_name,

        @NotBlank(message = "E-posta boş olamaz")
        @Email(message = "Geçerli bir e-posta adresi giriniz")
        String email,

        @NotBlank(message = "Mesaj boş olamaz")
        @Size(min = 10, message = "Mesaj en az 10 karakter olmalıdır")
        String message
) {}