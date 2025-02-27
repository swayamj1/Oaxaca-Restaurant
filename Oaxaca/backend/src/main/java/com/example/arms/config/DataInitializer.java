package com.example.arms.config;

import com.example.arms.model.RestaurantTable;
import com.example.arms.repository.TableRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.util.Arrays;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(TableRepository tableRepository) {
        return args -> {
            // Check if tables already exist
            if (tableRepository.count() == 0) {
                // Create 6 tables with different sizes
                List<RestaurantTable> defaultTables = Arrays.asList(
                    new RestaurantTable(1, 2), // Table for 2
                    new RestaurantTable(2, 2), // Table for 2
                    new RestaurantTable(3, 4), // Table for 4
                    new RestaurantTable(4, 4), // Table for 4
                    new RestaurantTable(5, 6), // Table for 6
                    new RestaurantTable(6, 8)  // Table for 8
                );
                
                tableRepository.saveAll(defaultTables);
                System.out.println("Database initialized with default tables");
            } else {
                System.out.println("Tables already exist in the database, skipping initialization");
            }
        };
    }
} 