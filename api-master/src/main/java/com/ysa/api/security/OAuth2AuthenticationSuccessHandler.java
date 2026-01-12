package com.ysa.api.security;

import com.ysa.api.exception.BadRequestException;
import com.ysa.api.model.RefreshToken;
import com.ysa.api.model.User;
import com.ysa.api.model.enums.UserProvider;
import com.ysa.api.repository.UserRepository;
import com.ysa.api.service.RefreshTokenService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;
import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
@Slf4j
public class OAuth2AuthenticationSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;
    private final UserRepository userRepository;
    private final CustomUserDetailsService customUserDetailsService;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.oauth2.redirect-uri}")
    private String reactRedirectUri;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
                                        HttpServletResponse response,
                                        Authentication authentication) throws IOException, ServletException {

        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        Map<String, Object> attributes = oAuth2User.getAttributes();
        String email = (String) attributes.get("email");


        log.info("Google OAuth2 doğrulaması başarılı. E-posta: {}", email);

        try {
            User user = findOrCreateGoogleUser(email, attributes);

            UserDetails userDetails = customUserDetailsService.loadUserByUsername(email);
            String accessToken = jwtService.generateToken(userDetails);
            RefreshToken refreshToken = refreshTokenService.createRefreshToken(email);

            String targetUrl = UriComponentsBuilder.fromUriString(reactRedirectUri)
                    .queryParam("accessToken", accessToken)
                    .queryParam("refreshToken", refreshToken.getToken())
                    .queryParam("username", user.getUsername())
                    .build().toUriString();


            log.info("Kullanıcı başarıyla frontend'e yönlendiriliyor. Kullanıcı: {}", user.getUsername());

            getRedirectStrategy().sendRedirect(request, response, targetUrl);

        } catch (RuntimeException e) {
            log.warn("OAuth2 giriş işlemi sırasında hata oluştu. E-posta: {}, Hata: {}", email, e.getMessage());

            String encodedMessage = URLEncoder.encode(e.getMessage(), StandardCharsets.UTF_8);

            String errorUrl = UriComponentsBuilder.fromUriString("http://localhost:5173/login")
                    .queryParam("error", "provider_mismatch")
                    .queryParam("message", encodedMessage)
                    .build().toUriString();

            log.info("Kullanıcı hata sayfasına yönlendiriliyor: {}", errorUrl);

            getRedirectStrategy().sendRedirect(request, response, errorUrl);
        }
    }

    private User findOrCreateGoogleUser(String email, Map<String, Object> attributes) {
        Optional<User> userOptional = userRepository.findByEmail(email);

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            if (user.getProvider() != UserProvider.GOOGLE) {
                log.warn("Provider uyuşmazlığı! E-posta: {} için beklenen: GOOGLE, bulunan: {}", email, user.getProvider());

                throw new BadRequestException(
                        "Bu e-posta adresi (" + user.getProvider() + ") ile kayıtlıdır. Google ile giriş yapamazsınız."
                );
            }
            log.info("Mevcut Google kullanıcısı giriş yaptı: {}", user.getUsername());
            return user;
        } else {
            User newUser = new User();
            newUser.setEmail(email);
            newUser.setUsername(email.split("@")[0] + "_" + UUID.randomUUID().toString().substring(0, 4));
            newUser.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
            newUser.setProvider(UserProvider.GOOGLE);
            newUser.setAdmin(false);
            newUser.setProviderId((String) attributes.get("sub"));

            User savedUser = userRepository.save(newUser);

            log.info("Yeni Google kullanıcısı oluşturuldu. Username: {}, Email: {}", savedUser.getUsername(), email);

            return savedUser;
        }
    }
}