package com.ysa.api.config;

import com.ysa.api.security.*;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;


@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final JwtAuthenticationEntryPoint jwtAuthEntryPoint;
    private final CustomAccessDeniedHandler customAccessDeniedHandler;
    private final OAuth2AuthenticationSuccessHandler oAuth2AuthenticationSuccessHandler;
    private final RateLimitFilter rateLimitFilter;

    //login işlemini yürütür
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    //gelen tum http isteklerini yonetir
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                //spring securitirin webconfigdeki cors ayarlarını kullanmasını saglarız
                .cors(Customizer.withDefaults())
                //tokenı gecersiz korumalı alana girerse onu jwtauth sınıfa yonlendirir ve 401 hatası doner
                .exceptionHandling(exception -> exception
                        .authenticationEntryPoint(jwtAuthEntryPoint)    //401 hatalarını yakalar
                        .accessDeniedHandler(customAccessDeniedHandler) // 403 (Yasaklı) hatalarını yakalar
                )
                //url bazlı yetkilnedirme kurallar
                .authorizeHttpRequests(authorize -> authorize
                        .requestMatchers(//herkese acık urller
                                "/api/auth/**",
                                "/api/products",
                                "/api/products/*",
                                "/swagger-ui.html",
                                "/swagger-ui/**",
                                "/v3/api-docs/**",
                                "/login/oauth2/code/*"
                        ).permitAll()
                        .requestMatchers("/api/contact").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/products/*/reviews").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/documentation/products").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/products/*/documentation").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/categories").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/technologies").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/categories/*/technologies").permitAll() // Kategori ID'si ne olursa olsun izin ver
                        // .authorizeHttpRequests içine şunu ekle:
                        .requestMatchers(HttpMethod.GET, "/api/blogs/**").permitAll()
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")//admin rolundekilerin girecegi
                        .anyRequest().authenticated()//diger tum urller jwt gerekli
                )
                //oturum yonetiminde hafıza yok ve guvenlik jwt ile
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .oauth2Login(oauth2 -> oauth2
                        // Başarılı girişten SONRA token'larımızı üretecek handler'ı ayarla
                        .successHandler(oAuth2AuthenticationSuccessHandler)
                )
                //jwt den onceye koyduk limiti asarsa jwt filan ugrasmadan kaybolur istek
                .addFilterBefore(rateLimitFilter, UsernamePasswordAuthenticationFilter.class)
                //jwt konrolunu form ile girişten onceye koydum
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
                .httpBasic(AbstractHttpConfigurer::disable)
                .formLogin(AbstractHttpConfigurer::disable);

        return http.build();

    }
}