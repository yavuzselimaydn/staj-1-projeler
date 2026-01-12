package com.ysa.api.utils;

import com.ysa.api.exception.TooManyRequestsException;
import com.ysa.api.service.RateLimitingService;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.ConsumptionProbe;

public class RateLimitUtil {

    /**
     * Belirli bir işlem için rate limit kontrolü yapar.
     * Eğer limit aşılmışsa TooManyRequestsException fırlatır.
     *
     * @param service RateLimitingService referansı
     * @param ipAddress Kullanıcının IP adresi
     * @param actionKey Bucket için kullanılacak anahtar (örn: "login", "register")
     * @param actionDisplayName Hata mesajında görünecek işlem adı (örn: "giriş", "kayıt")
     */
    public static void checkBucket(RateLimitingService service, String ipAddress, String actionKey, String actionDisplayName) {
        Bucket strictBucket = service.resolveStrictBucket(ipAddress, actionKey);
        ConsumptionProbe probe = strictBucket.tryConsumeAndReturnRemaining(1);

        if (!probe.isConsumed()) {
            long waitForRefill = probe.getNanosToWaitForRefill() / 1_000_000_000;
            throw new TooManyRequestsException(
                    "Çok fazla " + actionDisplayName + " denemesi. Lütfen " + waitForRefill + " saniye bekleyin."
            );
        }
    }
}