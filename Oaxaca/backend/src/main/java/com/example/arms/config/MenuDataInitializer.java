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

    // Menu initializer - automatically loads Mexican menu items if none exist
    @Bean
    CommandLineRunner initMenuDatabase(MenuRepository menuRepository) {
        return args -> {
            // Check if specific menu items already exist
            if (menuRepository.findByName("Guacamole & Chips").isEmpty()) {
                System.out.println("Adding default menu items from MenuDataInitializer");
                
                // Create sample menu items
                List<MenuItems> menuItems = new ArrayList<>();
                
                // Starters
                MenuItems guacamoleChips = new MenuItems(
                    "Guacamole & Chips", 
                    "Freshly made guacamole served with crispy tortilla chips.",
                    6.99, 
                    "Starters",
                    300,
                    true,
                    true,
                    true,
                    "None"
                );
                menuItems.add(guacamoleChips);
                
                MenuItems quesoFundido = new MenuItems(
                    "Queso Fundido",
                    "Melted cheese dip with chorizo and tortilla chips.",
                    7.99,
                    "Starters",
                    500,
                    false,
                    false,
                    true,
                    "Dairy"
                );
                menuItems.add(quesoFundido);
                
                // Main Courses
                MenuItems tacosAlPastor = new MenuItems(
                    "Tacos Al Pastor",
                    "Marinated pork with pineapple, onions, and cilantro in soft tortillas.",
                    12.99,
                    "Mains",
                    450,
                    false,
                    false,
                    true,
                    "None"
                );
                menuItems.add(tacosAlPastor);
                
                MenuItems enchiladasVerdes = new MenuItems(
                    "Enchiladas Verdes",
                    "Corn tortillas filled with chicken, topped with green salsa and cheese.",
                    14.99,
                    "Mains",
                    600,
                    false,
                    false,
                    true,
                    "Dairy"
                );
                menuItems.add(enchiladasVerdes);
                
                MenuItems carneAsada = new MenuItems(
                    "Carne Asada",
                    "Grilled steak served with rice, beans, and tortillas.",
                    16.99,
                    "Mains",
                    700,
                    false,
                    true,
                    true,
                    "None"
                );
                menuItems.add(carneAsada);
                
                MenuItems chilesRellenos = new MenuItems(
                    "Chiles Rellenos",
                    "Poblano peppers stuffed with cheese, battered and fried.",
                    13.99,
                    "Mains",
                    550,
                    true,
                    false,
                    true,
                    "Dairy, Gluten"
                );
                menuItems.add(chilesRellenos);
                
                // Sides
                MenuItems riceAndBeans = new MenuItems(
                    "Rice & Beans",
                    "Traditional Mexican rice served with refried beans.",
                    0.00,
                    "Sides",
                    250,
                    true,
                    true,
                    true,
                    "None"
                );
                menuItems.add(riceAndBeans);
                
                // Desserts
                MenuItems churros = new MenuItems(
                    "Churros",
                    "Mexican fried-dough pastry with cinnamon sugar and chocolate dipping sauce.",
                    5.99,
                    "Desserts",
                    350,
                    true,
                    false,
                    true,
                    "Gluten, Dairy"
                );
                menuItems.add(churros);
                
                // Drinks
                MenuItems mexicanHotChocolate = new MenuItems(
                    "Mexican Hot Chocolate",
                    "Rich hot chocolate with cinnamon and a hint of chili.",
                    3.99,
                    "Drinks",
                    200,
                    true,
                    true,
                    true,
                    "Dairy"
                );
                menuItems.add(mexicanHotChocolate);
                
                MenuItems horchata = new MenuItems(
                    "Horchata",
                    "Sweet rice milk flavored with cinnamon.",
                    2.99,
                    "Drinks",
                    150,
                    true,
                    true,
                    true,
                    "None"
                );
                menuItems.add(horchata);
                
                // Save all menu items
                menuRepository.saveAll(menuItems);
                System.out.println("Database initialized with sample menu items");
            } else {
                System.out.println("Menu items already exist in the database, skipping initialization from MenuDataInitializer");
            }
        };
    }
} 