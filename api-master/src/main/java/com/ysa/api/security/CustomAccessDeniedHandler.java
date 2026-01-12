package com.ysa.api.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ysa.api.dto.response.ErrorResponseDTO;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class CustomAccessDeniedHandler implements AccessDeniedHandler {
    private final ObjectMapper objectMapper;
    // Bu metot, bir kullanıcının yetkisi olmayan bir yere
    // (örn: ROLE_USER'ın /api/admin'e) girmeye çalışması durumunda
    // Spring Security tarafından OTOMATİK olarak çağrılır.
    @Override
    public void handle(HttpServletRequest request,
                       HttpServletResponse response,
                       AccessDeniedException accessDeniedException) throws IOException, ServletException {

        // 403 (Forbidden) durum kodunu ayarla
        response.setStatus(HttpStatus.FORBIDDEN.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);

        // Bizim standart ErrorResponseDTO'muzu oluştur
        ErrorResponseDTO errorResponse = new ErrorResponseDTO(
                HttpStatus.FORBIDDEN.value(),
                "Erişim Reddedildi: Bu kaynağa erişim yetkiniz bulunmamaktadır."
                // accessDeniedException.getMessage() de kullanılabilir,
                // ama genelde bu mesaj daha nettir.
        );

        // JSON'u manuel olarak HTTP yanıtına yaz
        objectMapper.writeValue(response.getOutputStream(), errorResponse);
    }
}