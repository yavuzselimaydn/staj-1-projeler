package com.ysa.api.dto;

public record EmailMessageDTO(
        String to,
        String subject,
        String text
)  {
}