package com.ysa.api.service;

import com.ysa.api.dto.EmailMessageDTO;
import com.ysa.api.dto.request.*;
import com.ysa.api.dto.response.AuthResponseDTO;
import com.ysa.api.dto.response.LoginResponseDTO;
import com.ysa.api.dto.response.UserResponseDTO;
import com.ysa.api.exception.TokenRefreshException;
import com.ysa.api.exception.UserAlreadyExistsException;
import com.ysa.api.model.RefreshToken;
import com.ysa.api.model.User;
import com.ysa.api.model.enums.UserProvider;
import com.ysa.api.producer.EmailProducer;
import com.ysa.api.repository.RefreshTokenRepository;
import com.ysa.api.repository.UserRepository;
import com.ysa.api.security.CustomUserDetailsService;
import com.ysa.api.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;
    private final CustomUserDetailsService customUserDetailsService;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordResetService passwordResetService;
    private final EmailProducer emailProducerService;

    @Value("${jwt.expiration-ms}")
    private long jwtExpirationMs;

    @Transactional
    public UserResponseDTO registerUser(RegisterRequestDTO request) {

        if (userRepository.findByUsername(request.username()).isPresent()) {
            throw new UserAlreadyExistsException("Kullanıcı adı zaten alınmış: " + request.username());
        }
        if (userRepository.findByEmail(request.email()).isPresent()) {
            throw new UserAlreadyExistsException("E-posta adresi zaten kayıtlı: " + request.email());
        }

        User newUser = new User();
        newUser.setUsername(request.username());
        newUser.setEmail(request.email());
        newUser.setPassword(passwordEncoder.encode(request.password()));
        newUser.setProvider(UserProvider.LOCAL);
        newUser.setAdmin(false);

        User savedUser = userRepository.save(newUser);

        return UserResponseDTO.fromEntity(savedUser);
    }

    @Transactional
    public LoginResponseDTO loginUser(LoginRequestDTO request) {

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.usernameOrEmail(),
                        request.password()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String accessToken = jwtService.generateToken(userDetails);
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(userDetails.getUsername());

        return new LoginResponseDTO(
                accessToken,
                refreshToken.getToken(),
                System.currentTimeMillis() + jwtExpirationMs,
                userDetails.getUsername()
        );
    }

    @Transactional
    public AuthResponseDTO refreshToken(RefreshTokenRequestDTO request) {
        String requestRefreshToken = request.refreshToken();

        RefreshToken refreshToken = refreshTokenRepository.findByToken(requestRefreshToken)
                .orElseThrow(() -> new TokenRefreshException(requestRefreshToken, "Refresh token veritabanında bulunamadı."));

        refreshTokenService.verifyExpiration(refreshToken);

        User user = refreshToken.getUser();

        UserDetails userDetails = customUserDetailsService.loadUserByUsername(user.getUsername());

        String newAccessToken = jwtService.generateToken(userDetails);

        return new AuthResponseDTO(
                newAccessToken,
                requestRefreshToken,
                System.currentTimeMillis() + jwtExpirationMs
        );
    }

    @Transactional
    public void logoutUser(RefreshTokenRequestDTO request) {

        refreshTokenService.deleteRefreshToken(request.refreshToken());
    }

    public String forgotPassword(ForgotPasswordRequestDTO request) {
        String code = passwordResetService.createResetCode(request.email());

        String emailText = "Şifrenizi sıfırlamak için lütfen bu 6 haneli kodu kullanın: " + code +
                "\nBu kod 10 dakika geçerlidir.";

        EmailMessageDTO emailMessage = new EmailMessageDTO(
                request.email(),
                "Şifre Sıfırlama Kodu",
                emailText
        );

        emailProducerService.sendEmail(emailMessage);

        return "Şifre sıfırlama kodu e-postanıza gönderildi.";
    }

    public String validatePasswordResetToken(ValidateCodeRequestDTO request) {
        passwordResetService.validateCode(request.email(), request.code());
        return "Kod doğrulandı.";
    }

    public String resetPassword(ResetPasswordRequestDTO request) {
        passwordResetService.resetPassword(request.email(), request.code(), request.newPassword());
        return "Şifre başarıyla güncellendi.";
    }
}