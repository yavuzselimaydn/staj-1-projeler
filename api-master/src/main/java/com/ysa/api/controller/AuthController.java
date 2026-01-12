package com.ysa.api.controller;

import com.ysa.api.dto.request.*;
import com.ysa.api.dto.response.AuthResponseDTO;
import com.ysa.api.dto.response.LoginResponseDTO;
import com.ysa.api.dto.response.SuccessResponseDTO; // Yeni import
import com.ysa.api.dto.response.UserResponseDTO;
import com.ysa.api.exception.TooManyRequestsException;
import com.ysa.api.service.AuthService;
import com.ysa.api.service.RateLimitingService;
import com.ysa.api.utils.ClientIpUtil;
import com.ysa.api.utils.RateLimitUtil;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.ConsumptionProbe;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final RateLimitingService rateLimitingService;

    @PostMapping("/register")
    public ResponseEntity<SuccessResponseDTO<UserResponseDTO>> registerUser(
            @Valid @RequestBody RegisterRequestDTO request,
            HttpServletRequest servletRequest
    ) {
        String ipAddress = ClientIpUtil.getClientIp(servletRequest);

        RateLimitUtil.checkBucket(rateLimitingService, ipAddress, "register", "kayıt");

        UserResponseDTO registeredUser = authService.registerUser(request);

        SuccessResponseDTO<UserResponseDTO> response = new SuccessResponseDTO<>(registeredUser);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<SuccessResponseDTO<LoginResponseDTO>> loginUser(
            @Valid @RequestBody LoginRequestDTO request,
            HttpServletRequest servletRequest
    ) {
        String ipAddress = ClientIpUtil.getClientIp(servletRequest);

        LoginResponseDTO authResponse = authService.loginUser(request,ipAddress);

        SuccessResponseDTO<LoginResponseDTO> response = new SuccessResponseDTO<>(authResponse);

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PostMapping("/refresh")
    public ResponseEntity<SuccessResponseDTO<AuthResponseDTO>> refreshToken(
            @Valid @RequestBody RefreshTokenRequestDTO request,
            HttpServletRequest servletRequest
    ) {
        String ipAddress = ClientIpUtil.getClientIp(servletRequest);

        RateLimitUtil.checkBucket(rateLimitingService, ipAddress, "refresh", "Refresh Token");

        AuthResponseDTO authResponse = authService.refreshToken(request);

        SuccessResponseDTO<AuthResponseDTO> response = new SuccessResponseDTO<>(authResponse);

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PostMapping("/logout")
    public ResponseEntity<SuccessResponseDTO<String>> logoutUser(
            @Valid @RequestBody RefreshTokenRequestDTO request,
            HttpServletRequest servletRequest
    ) {
        String ipAddress = ClientIpUtil.getClientIp(servletRequest);

        RateLimitUtil.checkBucket(rateLimitingService, ipAddress, "logout", "çıkış yapma");

        authService.logoutUser(request);

        SuccessResponseDTO<String> response = new SuccessResponseDTO<>(
                "Çıkış işlemi başarılı. Token geçersiz kılındı."
        );

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<SuccessResponseDTO<String>> forgotPassword(
            @Valid @RequestBody ForgotPasswordRequestDTO request,
            HttpServletRequest servletRequest
    ) {
        String ipAddress = ClientIpUtil.getClientIp(servletRequest);
        RateLimitUtil.checkBucket(rateLimitingService, ipAddress, "forgot_pass", "şifre sıfırlama");

        String message = authService.forgotPassword(request);
        return new ResponseEntity<>(new SuccessResponseDTO<>(message), HttpStatus.OK);
    }

    @PostMapping("/validate-token")
    public ResponseEntity<SuccessResponseDTO<String>> validateToken(
            @Valid @RequestBody ValidateCodeRequestDTO request,
            HttpServletRequest servletRequest
    ) {
        String ipAddress = ClientIpUtil.getClientIp(servletRequest);
        RateLimitUtil.checkBucket(rateLimitingService, ipAddress, "validate-token", "validate token");

        String message = authService.validatePasswordResetToken(request);
        return new ResponseEntity<>(new SuccessResponseDTO<>(message), HttpStatus.OK);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<SuccessResponseDTO<String>> resetPassword(
            @Valid @RequestBody ResetPasswordRequestDTO request,
            HttpServletRequest servletRequest
    ) {
        String ipAddress = ClientIpUtil.getClientIp(servletRequest);
        RateLimitUtil.checkBucket(rateLimitingService, ipAddress, "reset-password", "reset password");

        String message = authService.resetPassword(request);
        return new ResponseEntity<>(new SuccessResponseDTO<>(message), HttpStatus.OK);
    }
}