package com.example.arms.config;

import com.example.arms.model.RestaurantTable;
import com.example.arms.repository.TableRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(TableRepository tableRepository) {
        return args -> {
            // Create 6 tables with different sizes
            tableRepository.save(new RestaurantTable(1, 2)); // Table for 2
            tableRepository.save(new RestaurantTable(2, 2)); // Table for 2
            tableRepository.save(new RestaurantTable(3, 4)); // Table for 4
            tableRepository.save(new RestaurantTable(4, 4)); // Table for 4
            tableRepository.save(new RestaurantTable(5, 6)); // Table for 6
            tableRepository.save(new RestaurantTable(6, 8)); // Table for 8
            
            System.out.println("Database initialized with default tables");
        };
    }
} 