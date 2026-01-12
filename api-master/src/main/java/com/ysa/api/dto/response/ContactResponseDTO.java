package com.ysa.api.dto.response;

import com.ysa.api.model.Contact;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

public record ContactResponseDTO(
        Long id,
        String fullName, // Ad ve Soyadı birleştirelim
        String email,
        String message,
        String ipAddress,
        String createdAt // Okunabilir tarih
) {
    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")
            .withZone(ZoneId.systemDefault());

    public static ContactResponseDTO fromEntity(Contact contact) {
        return new ContactResponseDTO(
                contact.getId(),
                contact.getFirstName() + " " + contact.getLastName(),
                contact.getEmail(),
                contact.getMessage(),
                contact.getIpAddress(),
                FORMATTER.format(contact.getCreatedAt())
        );
    }
}