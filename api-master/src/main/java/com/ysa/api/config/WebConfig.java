package com.ysa.api.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    //CORS(Cross-Origin Resource Sharing) ayarı : springe 3000 ve 3001 portlarından gelen istekler güvenli diyorum.
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry
                .addMapping("/api/**") //kural /api/ altındaki yollar iicn gecerli
                .allowedOrigins(
                        "http://localhost:3000",
                        "http://localhost:3001",
                        "http://localhost:5173",
                        "http://localhost:5174"
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*") // HTTP deki tum headerlara izin ver.
                .allowCredentials(true); //cookie ve token bilgileriin gonderilmesine izin ver.
    }
}