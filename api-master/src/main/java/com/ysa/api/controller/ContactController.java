package com.ysa.api.controller;

import com.ysa.api.dto.request.ContactRequestDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.service.ContactService;
import com.ysa.api.service.RateLimitingService;
import com.ysa.api.utils.ClientIpUtil;
import com.ysa.api.utils.RateLimitUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;
    private final RateLimitingService rateLimitingService; // Spam korumasi icin

    @PostMapping
    public ResponseEntity<SuccessResponseDTO<String>> sendMessage(
            @Valid @RequestBody ContactRequestDTO request,
            HttpServletRequest servletRequest
    ) {
        String ipAddress = ClientIpUtil.getClientIp(servletRequest);

        RateLimitUtil.checkBucket(rateLimitingService, ipAddress, "contact_submit", "mesaj gönderme");

        contactService.saveContactMessage(request, ipAddress);

        return new ResponseEntity<>(
                new SuccessResponseDTO<>("Mesajınız başarıyla alındı. Teşekkürler!"),
                HttpStatus.CREATED
        );
    }
}