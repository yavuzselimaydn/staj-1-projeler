package com.ysa.api.producer;

import com.ysa.api.dto.EmailMessageDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailProducer {

    private final RabbitTemplate rabbitTemplate;
    //dagıtım merkezi ismi
    @Value("${rabbitmq.exchange.name}")
    private String exchangeName;

    //mesaj hangi kuyruga
    @Value("${rabbitmq.routing.key}")
    private String routingKey;

    //aldıgı java nesnesini jsona donusturur ve metni rabbitmq sunucusuna gonderir:excname : nereye ,routinkey:hangi konu ile
    public void sendEmail(EmailMessageDTO emailMessage) {
        log.info("E-posta kuyruğa gönderiliyor. Alıcı: {}", emailMessage.to());
        rabbitTemplate.convertAndSend(exchangeName, routingKey, emailMessage);
    }
}