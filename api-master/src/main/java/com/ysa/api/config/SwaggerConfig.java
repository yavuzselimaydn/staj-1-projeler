package com.ysa.api.config; // Senin paket adın

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI myOpenAPI() {

        Server localServer = new Server();
        localServer.setUrl("http://localhost:8081");
        localServer.setDescription("Lokal Geliştirme Ortamı (DEV)");

        Server productionServer = new Server();
        productionServer.setUrl("https://api.starterkit.com");
        productionServer.setDescription("Üretim Ortamı (PROD)");

        Contact contact = new Contact();
        contact.setEmail("yavuzselimaydin6@gmail.com");
        contact.setName("Yavuz Selim Aydın");

        License mitLicense = new License()
                .name("MIT License")
                .url("https://choosealicense.com/licenses/mit/");

        Info info = new Info()
                .title("Starter Kit Satış API")
                .version("1.0.0")
                .description("React Native Starter Kit projesi için backend API dokümantasyonu.")
                .contact(contact)
                .license(mitLicense);

        return new OpenAPI()
                .info(info)
                .servers(List.of(localServer, productionServer));
    }
}