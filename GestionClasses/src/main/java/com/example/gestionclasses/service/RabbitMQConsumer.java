package com.example.gestionclasses.service;

import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
public class RabbitMQConsumer {

    @RabbitListener(queues = "student_queue")
    public void consumeMessageFromQueue(String message) {
        System.out.println("Message received from student_queue: " + message);
        // Additional logic could be added here, like updating a notification service
    }
}
