package com.ysa.api.service;

import com.ysa.api.exception.TooManyRequestsException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import java.time.Duration;

@Service
@RequiredArgsConstructor
@Slf4j
public class LoginAttemptService {

    private final RedisTemplate<String, Object> redisTemplate;
    private static final int MAX_ATTEMPTS = 10;
    private static final Duration LOCK_DURATION = Duration.ofMinutes(60);
    private static final String PREFIX = "login_attempt:";

    // ceza var mı kontrol, sınır aşıldıysa hata
    public void checkLoginAttempts(String key) {
        String redisKey = PREFIX + key;
        Integer attempts = (Integer) redisTemplate.opsForValue().get(redisKey);

        if (attempts != null && attempts >= MAX_ATTEMPTS) {
            log.warn("GÜVENLİK UYARISI: IP adresi geçici olarak engellendi! Çok fazla başarısız deneme. IP: {}", key);

            throw new TooManyRequestsException("Çok fazla başarısız giriş denemesi. Lütfen 60 dakika sonra tekrar deneyin.");
        }
    }

    // yanlış girdi sayacı artırır ve zamanı başlatır
    public void loginFailed(String key) {
        String redisKey = PREFIX + key;
        Integer attempts = (Integer) redisTemplate.opsForValue().get(redisKey);
        int newCount = 1;

        if (attempts == null) {
            redisTemplate.opsForValue().set(redisKey, 1, LOCK_DURATION);
        } else {
            newCount = attempts + 1;
            redisTemplate.opsForValue().increment(redisKey);
        }

        log.warn("Başarısız giriş denemesi kaydedildi. IP: {}, Toplam Deneme: {}/{}", key, newCount, MAX_ATTEMPTS);
    }

    // doğru giriş sicili temizle
    public void loginSucceeded(String key) {
        String redisKey = PREFIX + key;

        if (Boolean.TRUE.equals(redisTemplate.hasKey(redisKey))) {
            log.info("Başarılı giriş yapıldı. Hatalı deneme sayacı sıfırlandı. IP: {}", key);
            redisTemplate.delete(redisKey);
        }
    }
}