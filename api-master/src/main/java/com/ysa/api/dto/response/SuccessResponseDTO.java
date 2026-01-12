package com.ysa.api.dto.response;

import java.time.LocalDateTime;

public class SuccessResponseDTO<T> {

    private LocalDateTime timestamp;
    private boolean success;
    private T data;

    public SuccessResponseDTO(T data) {
        this.timestamp = LocalDateTime.now();
        this.success = true;
        this.data = data;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public boolean isSuccess() {
        return success;
    }

    public T getData() {
        return data;
    }
}