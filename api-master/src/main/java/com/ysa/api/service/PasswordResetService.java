package com.ysa.api.service;

import com.ysa.api.exception.BadRequestException;
import com.ysa.api.exception.ResourceNotFoundException;
import com.ysa.api.model.User;
import com.ysa.api.model.enums.UserProvider;
import com.ysa.api.repository.UserRepository;
import com.ysa.api.utils.CodeGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Duration;

@Service
@RequiredArgsConstructor
public class PasswordResetService {

    private final RedisTemplate<String, Object> redisTemplate;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final CodeGenerator codeGenerator;

    private static final String REDIS_PREFIX = "password_reset:";
    private static final Duration CODE_EXPIRATION = Duration.ofMinutes(10);


    public String createResetCode(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Kullanıcı bulunamadı: " + email));

        if (user.getProvider() != UserProvider.LOCAL) {
            throw new BadRequestException(
                    "Bu e-posta " + user.getProvider().name() + " ile kayıtlıdır. Şifre sıfırlayamazsınız."
            );
        }

        String code = codeGenerator.generate6DigitCode();
        String key = REDIS_PREFIX + email;

        redisTemplate.opsForValue().set(key, code, CODE_EXPIRATION);
        return code;
    }

    @Transactional
    public void validateCode(String email, String code) {
        String key = REDIS_PREFIX + email;
        String storedCode = (String) redisTemplate.opsForValue().get(key);

        if (storedCode == null) {
            throw new BadRequestException("Geçersiz veya süresi dolmuş sıfırlama kodu.");
        }
        if (!storedCode.equals(code)) {
            throw new BadRequestException("Sıfırlama kodu hatalı.");
        }
    }

    @Transactional
    public void resetPassword(String email, String code, String newPassword) {
        validateCode(email, code);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Kullanıcı bulunamadı: " + email));

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        redisTemplate.delete(REDIS_PREFIX + email);
    }
}