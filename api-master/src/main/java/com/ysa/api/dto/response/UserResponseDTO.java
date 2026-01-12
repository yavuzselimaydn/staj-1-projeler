package com.ysa.api.dto.response;

import com.ysa.api.model.User; // Entity'mizi import ediyoruz
import java.time.Instant;

public record UserResponseDTO(
        String email,
        Instant createdAt
) {

    public static UserResponseDTO fromEntity(User user) {
        return new UserResponseDTO(
                user.getEmail(),
                user.getCreatedAt()
        );
    }
}