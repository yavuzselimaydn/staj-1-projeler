package com.ysa.api.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.AuthenticationServiceException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.security.SignatureException;

//her istekte jwt kimlik dogrulaması yapar.
@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final CustomUserDetailsService customUserDetailsService;
    private final JwtAuthenticationEntryPoint jwtAuthEntryPoint;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {

        final String authHeader = request.getHeader("Authorization");
        //baslık yok ve bearr ile baslamıyor ise bir sonraki filtereye devret.
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }
        //token dogrulama
        try {
            final String jwt = authHeader.substring(7);
            final String usernameOrEmail = jwtService.extractUsername(jwt); //hata gelebilri
            //isim bulduysan ve auth kayıtı yok ise kontrol
            if (usernameOrEmail != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                //dbden user ı arar
                UserDetails userDetails = this.customUserDetailsService.loadUserByUsername(usernameOrEmail);
                //dbdeki ve gelen imza uyusuyor mu
                if (jwtService.isTokenValid(jwt, userDetails)) { // Bu satır hata fırlatabilir
                    UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                            userDetails,
                            null,
                            userDetails.getAuthorities()
                    );
                    authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    //kontrol tamam kısıyı kayıt defterine yazdım
                    SecurityContextHolder.getContext().setAuthentication(authToken);
                }
            }
            // Hata yoksa, zincire devam et
            filterChain.doFilter(request, response);

        } catch (ExpiredJwtException e) {
            request.setAttribute("exception_message", "Oturum süresi doldu. Lütfen tekrar giriş yapın.");
            jwtAuthEntryPoint.commence(request, response, new AuthenticationServiceException(e.getMessage(), e));
            return;
        } catch (SignatureException | MalformedJwtException e) {
            request.setAttribute("exception_message", "Geçersiz token. Token yapısı bozulmuş.");
            jwtAuthEntryPoint.commence(request, response, new AuthenticationServiceException(e.getMessage(), e));
            return;
        } catch (Exception e) {
            request.setAttribute("exception_message", "Token doğrulamada beklenmeyen hata.");
            jwtAuthEntryPoint.commence(request, response, new AuthenticationServiceException(e.getMessage(), e));
            return;
        }
    }
}