package com.ysa.api.service;

import com.ysa.api.dto.EmailMessageDTO;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;


import java.nio.charset.StandardCharsets;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailConsumerService {

    @Autowired
    private JavaMailSender mailSender;
    private final TemplateEngine templateEngine; // Thymeleaf motoru

    //quena.name kuyrugunu dinle surekli
    @RabbitListener(queues = "${rabbitmq.queue.name}")
    public void handleEmailMessage(EmailMessageDTO message) {
        log.info("E-posta kuyruktan alındı: {}", message.to());

        try {
            // 1. MimeMessage Oluştur (HTML için gerekli)
            MimeMessage mimeMessage = mailSender.createMimeMessage();

            // 2. Helper ile ayarları yap (UTF-8 önemli)
            MimeMessageHelper helper = new MimeMessageHelper(
                    mimeMessage,
                    MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED,
                    StandardCharsets.UTF_8.name()
            );

            // 3. Thymeleaf Context'ini hazırla (Değişkenleri HTML'e gömmek için)
            Context context = new Context();
            // 'message.text()' içinde AuthService'ten gelen 'code' (123456) var
            context.setVariable("resetCode", message.text());

            // 4. HTML'i işle (Template adını veriyoruz: mail/forgot-password)
            String htmlContent = templateEngine.process("mail/forgot-password", context);

            // 5. Mail bilgilerini set et
            helper.setFrom("noreply@starterkit.com", "Starter Kit Destek"); // Gönderen Adı
            helper.setTo(message.to());
            helper.setSubject(message.subject());
            helper.setText(htmlContent, true); // 'true' -> Bu bir HTML içeriğidir

            mailSender.send(mimeMessage);
            log.info("HTML E-posta başarıyla gönderildi: {}", message.to());
        } catch (MessagingException | java.io.UnsupportedEncodingException e) {
            log.error("E-posta gönderilirken hata oluştu: {}", e.getMessage());
        }
    }
}