package com.ysa.api.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ysa.api.dto.response.ErrorResponseDTO;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationEntryPoint implements AuthenticationEntryPoint {
    private final ObjectMapper objectMapper;

    //korumalı endpointte gecersiz jwt olmadan istek gelirse bu metod json hatası doner
    @Override
    public void commence(HttpServletRequest request,
                         HttpServletResponse response,
                         AuthenticationException authException) throws IOException, ServletException {

        //hata mejanı aldım
        String errorMessage = (String) request.getAttribute("exception_message");
        if (errorMessage == null && authException != null) {
            errorMessage = authException.getMessage();
        }
        if (errorMessage == null) {
            errorMessage = "Yetkisiz erişim.";
        }

        // 401 durum kodunu ayarla
        response.setStatus(HttpStatus.UNAUTHORIZED.value());
        //json yolluyorum derim
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);

        ErrorResponseDTO errorResponse = new ErrorResponseDTO(
                HttpStatus.UNAUTHORIZED.value(),
                "Yetkisiz Erişim: " + errorMessage
        );

        // JSON'u manuel olarak HTTP yanıtına yaz
        objectMapper.writeValue(response.getOutputStream(), errorResponse);
    }
}