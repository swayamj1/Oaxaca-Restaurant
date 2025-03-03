package com.example.arms.config;

import com.example.arms.model.Order;
import com.example.arms.repository.OrderRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;

@Configuration
public class OrderDataInitializer {

    @Bean
    CommandLineRunner initOrderDatabase(OrderRepository orderRepository) {
        return args -> {
            if (orderRepository.count() == 0) {
                System.out.println("Initializing sample orders in the database...");

                Order order1 = new Order(); // Table number 5
                order1.setStatus(Order.OrderStatus.READY);  // Uses the updated setStatus method
                order1.setTotalPrice(29.99);
                order1.setCreatedAt(LocalDateTime.now());
                order1.setUpdatedAt(LocalDateTime.now());

                orderRepository.save(order1);

                System.out.println("Sample orders added successfully!");
            }
        };
    }
}
