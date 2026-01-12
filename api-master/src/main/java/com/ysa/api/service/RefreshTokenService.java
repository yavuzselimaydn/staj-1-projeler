package com.ysa.api.service;

import com.ysa.api.exception.ResourceNotFoundException;
import com.ysa.api.exception.TokenRefreshException;
import com.ysa.api.model.RefreshToken;
import com.ysa.api.model.User;
import com.ysa.api.repository.RefreshTokenRepository;
import com.ysa.api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Instant;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepository;
    private final UserRepository userRepository;

    @Value("${jwt.refresh-expiration-ms}")
    private Long refreshTokenDurationMs;

    @Transactional
    public RefreshToken createRefreshToken(String usernameOrEmail) {
        User user = userRepository.findByUsernameOrEmail(usernameOrEmail, usernameOrEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Kullanıcı bulunamadı: " + usernameOrEmail));

        // Biz birden çok cihaza izin verdiğimiz için bu satırı yorumda bırakabiliriz
        // refreshTokenRepository.deleteByUser(user);

        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setUser(user);
        refreshToken.setExpiryDate(Instant.now().plusMillis(refreshTokenDurationMs));
        refreshToken.setToken(UUID.randomUUID().toString()); // Tahmin edilemez bir token

        return refreshTokenRepository.save(refreshToken);
    }

    public RefreshToken verifyExpiration(RefreshToken token) {
        if (token.getExpiryDate().isBefore(Instant.now())) {
            refreshTokenRepository.delete(token); // Süresi dolmuşsa DB'den sil
            throw new TokenRefreshException(token.getToken(), "Refresh token süresi dolmuş. Lütfen tekrar giriş yapın.");
        }
        return token;
    }

    public void deleteRefreshToken(String token) {
        RefreshToken refreshToken = refreshTokenRepository.findByToken(token)
                .orElseThrow(() ->
                        new TokenRefreshException(token, "Geçersiz refresh token. Veritabanında bulunamadı.")
                );
        refreshTokenRepository.delete(refreshToken);
    }
}