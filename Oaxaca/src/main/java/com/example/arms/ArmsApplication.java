package com.example.arms;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@SpringBootApplication
@EnableMongoRepositories
public class ArmsApplication {
    public static void main(String[] args) {
        SpringApplication.run(ArmsApplication.class, args);
    }
} 