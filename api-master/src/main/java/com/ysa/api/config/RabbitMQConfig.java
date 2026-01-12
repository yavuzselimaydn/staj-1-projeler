package com.ysa.api.config;

import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.core.*;
import org.springframework.amqp.rabbit.config.SimpleRabbitListenerContainerFactory;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    @Value("${rabbitmq.queue.name}")
    private String queueName;

    @Value("${rabbitmq.exchange.name}")
    private String exchangeName;

    @Value("${rabbitmq.routing.key}")
    private String routingKey;

    //queueName isminde kuyruk olusturur,durable:true yani rabbitmq yeniden baslasa bile silinmez.
    @Bean
    public Queue queue() {
        return new Queue(queueName, true);
    }

    //mesajları exhange namae gore kuyruklara yollar
    @Bean
    public TopicExchange exchange() {
        return new TopicExchange(exchangeName);
    }

    //kuyruk ile dagıtım i birlestirir. exchange gelen mesajın routtin keyi eslesirse o mesajı kuyruga atar.
    @Bean
    public Binding binding(Queue queue, TopicExchange exchange) {
        return BindingBuilder.bind(queue).to(exchange).with(routingKey);
    }

    //springe mesajları json işlemesini soyler
    @Bean
    public MessageConverter jsonMessageConverter() {
        return new Jackson2JsonMessageConverter();
    }

    //rabbitlistener metotlarının nasıl calısacagını yapılandırır
    @Bean
    public SimpleRabbitListenerContainerFactory rabbitListenerContainerFactory(ConnectionFactory connectionFactory) {
        SimpleRabbitListenerContainerFactory factory = new SimpleRabbitListenerContainerFactory();
        factory.setConnectionFactory(connectionFactory); //bu hattı kullan
        factory.setMessageConverter(jsonMessageConverter());//json ile konus
        return factory;
    }

}