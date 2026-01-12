package com.ysa.api.dto.response;

import java.time.LocalDateTime;

public class ErrorResponseDTO {

    private final LocalDateTime timestamp;
    private final boolean success;
    private final int status;
    private final String message;

    public ErrorResponseDTO(int status, String message) {
        this.timestamp = LocalDateTime.now();
        this.success = false;
        this.status = status;
        this.message = message;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public boolean isSuccess() {
        return success;
    }

    public int getStatus() {
        return status;
    }

    public String getMessage() {
        return message;
    }
}