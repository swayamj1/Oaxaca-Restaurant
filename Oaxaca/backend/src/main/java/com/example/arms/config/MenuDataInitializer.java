package com.example.arms.config;

import com.example.arms.model.MenuItems;
import com.example.arms.repository.MenuRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.util.Arrays;
import java.util.List;
import java.util.ArrayList;

@Configuration
public class MenuDataInitializer {

    // Commenting out the @Bean annotation to disable this initializer
    // @Bean
    CommandLineRunner initMenuDatabase(MenuRepository menuRepository) {
        return args -> {
            // Check if specific menu items already exist
            if (menuRepository.findByName("Bruschetta").isEmpty()) {
                System.out.println("Adding default menu items from MenuDataInitializer");
                
                // Create sample menu items
                List<MenuItems> menuItems = new ArrayList<>();
                
                // Starters
                MenuItems bruschetta = new MenuItems(
                    "Bruschetta", 
                    "Toasted bread topped with tomatoes, garlic, and basil",
                    6.99, 
                    "Starters",
                    220,
                    true,
                    false,
                    true,
                    "Gluten"
                );
                menuItems.add(bruschetta);
                
                MenuItems calamari = new MenuItems(
                    "Calamari",
                    "Crispy fried squid served with marinara sauce",
                    9.99,
                    "Starters",
                    340,
                    false,
                    false,
                    true,
                    "Gluten, Seafood"
                );
                menuItems.add(calamari);
                
                // Main Courses
                MenuItems margheritaPizza = new MenuItems(
                    "Margherita Pizza",
                    "Classic pizza with tomato sauce, mozzarella, and basil",
                    12.99,
                    "Main Courses",
                    850,
                    true,
                    false,
                    true,
                    "Gluten, Dairy"
                );
                menuItems.add(margheritaPizza);
                
                MenuItems spaghettiCarbonara = new MenuItems(
                    "Spaghetti Carbonara",
                    "Spaghetti with creamy egg sauce, pancetta, and parmesan",
                    14.99,
                    "Main Courses",
                    780,
                    false,
                    false,
                    true,
                    "Gluten, Dairy, Eggs"
                );
                menuItems.add(spaghettiCarbonara);
                
                // Desserts
                MenuItems tiramisu = new MenuItems(
                    "Tiramisu",
                    "Coffee-flavored Italian dessert with mascarpone cheese",
                    7.99,
                    "Desserts",
                    420,
                    true,
                    false,
                    true,
                    "Gluten, Dairy, Eggs"
                );
                menuItems.add(tiramisu);
                
                // Drinks
                MenuItems redWine = new MenuItems(
                    "House Red Wine",
                    "Glass of house red wine",
                    5.99,
                    "Drinks",
                    120,
                    true,
                    true,
                    true,
                    "Sulfites"
                );
                menuItems.add(redWine);
                
                // Save all menu items
                menuRepository.saveAll(menuItems);
                System.out.println("Database initialized with sample menu items");
            } else {
                System.out.println("Menu items already exist in the database, skipping initialization from MenuDataInitializer");
            }
        };
    }
} 