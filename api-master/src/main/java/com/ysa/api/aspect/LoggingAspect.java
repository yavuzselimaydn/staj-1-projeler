package com.ysa.api.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Aspect
@Component
public class LoggingAspect {

    private final Logger log = LoggerFactory.getLogger(this.getClass());

    /**
     * Nereleri loglayacağız?
     * com.ysa.api altındaki controller ve service paketlerindeki her şey.
     */
    @Pointcut("within(com.ysa.api.controller..*) || within(com.ysa.api.service..*)")
    public void applicationPackagePointcut() {
    }

    /**
     * Metot çalışmadan ÖNCE ve SONRA araya girer.
     */
    @Around("applicationPackagePointcut()")
    public Object logAround(ProceedingJoinPoint joinPoint) throws Throwable {
        long start = System.currentTimeMillis();

        // Metot ismi ve parametreleri al
        String methodName = joinPoint.getSignature().getName();
        String className = joinPoint.getSignature().getDeclaringType().getSimpleName();
        Object[] args = joinPoint.getArgs();

        if (log.isDebugEnabled()) {
            log.debug("GİRİŞ: {}.{}() ile argümanlar: {}", className, methodName, Arrays.toString(args));
        }

        try {
            // Metodu çalıştır (Asıl iş burada yapılır)
            Object result = joinPoint.proceed();

            long elapsedTime = System.currentTimeMillis() - start;

            if (log.isInfoEnabled()) {
                // Sadece Controller ise INFO, Service ise DEBUG basabilirsin.
                // Şimdilik hepsine INFO basıyoruz.
                log.info("ÇIKIŞ: {}.{}() - Süre: {} ms", className, methodName, elapsedTime);
            }
            return result;

        } catch (IllegalArgumentException e) {
            log.error("HATA: {}.{}() içinde geçersiz argüman: {}", className, methodName, Arrays.toString(args));
            throw e;
        }
    }
}