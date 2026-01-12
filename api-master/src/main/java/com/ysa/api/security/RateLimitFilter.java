package com.ysa.api.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ysa.api.dto.response.ErrorResponseDTO;
import com.ysa.api.service.RateLimitingService;
import com.ysa.api.utils.ClientIpUtil;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.ConsumptionProbe;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;

@Component
@RequiredArgsConstructor
public class RateLimitFilter extends OncePerRequestFilter {

    private final RateLimitingService rateLimitingService;
    private final ObjectMapper objectMapper;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        //istegin ip adresi
        String ipAddress = ClientIpUtil.getClientIp(request);
        //ip ait kova var mı
        Bucket bucket = rateLimitingService.resolveBucket(ipAddress);
        //kovadan bir jeton almaya calıs
        ConsumptionProbe probe = bucket.tryConsumeAndReturnRemaining(1);

        if (probe.isConsumed()) { //basarılı kovadan jeton aldık
            //kullanıcıya jeton bilgisini donyoruz
            response.addHeader("X-Rate-Limit-Remaining", String.valueOf(probe.getRemainingTokens()));
            //gecebilrisin diorum bir sonraki adıma
            filterChain.doFilter(request, response);
        } else {
            //kova bos jeton kalmamıs
            long waitForRefill = probe.getNanosToWaitForRefill() / 1_000_000_000;
            //429 hatası atıyoruz
            response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            response.addHeader("X-Rate-Limit-Retry-After-Seconds", String.valueOf(waitForRefill));

            ErrorResponseDTO errorResponse = new ErrorResponseDTO(
                    HttpStatus.TOO_MANY_REQUESTS.value(),
                    "Çok fazla istek gönderdiniz. Lütfen " + waitForRefill + " saniye bekleyin."
            );
            //kullanıcya hatayı donyoruz
            objectMapper.writeValue(response.getOutputStream(), errorResponse);
        }
    }
}