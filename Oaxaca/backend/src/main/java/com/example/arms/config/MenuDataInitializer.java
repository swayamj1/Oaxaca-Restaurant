package com.example.arms.config;

import com.example.arms.model.MenuItems;
import com.example.arms.repository.MenuRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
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
                    "None",
                    "https://grantourismotravels.com/wp-content/uploads/2017/11/Authentic-Guacamole-Recipe-Copyright-2023-Terence-Carter-Grantourismo-T-870x420.jpg"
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
                    "Dairy",
                    "https://tasteandsee.com/wp-content/uploads/2023/09/Queso-Fundido-with-Chorizo-OT-skillet-chips-2.jpg"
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
                    "None",
                    "https://i0.wp.com/johanjohansen.dk/wp-content/uploads/2018/03/johan-johansen-tacos-al-pastor.jpg?resize=1020%2C1020&ssl=1"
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
                    "Dairy",
                    "https://www.mylatinatable.com/wp-content/uploads/2016/02/enchiladas-foto-heroe-1024x650.jpg.webp"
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
                    "None",
                    "https://cafedelites.com/wp-content/uploads/2018/05/Carne-Asada-IMAGE-303.jpg"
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
                    "Dairy, Gluten",
                    "https://www.chilipeppermadness.com/wp-content/uploads/2024/09/Chiles-Rellenos-Recipe-SQ.jpg"
                );
                menuItems.add(chilesRellenos);
                
                // Sides
                MenuItems riceAndBeans = new MenuItems(
                    "Rice & Beans",
                    "Traditional Mexican rice served with refried beans.",
                    4.50,
                    "Sides",
                    250,
                    true,
                    true,
                    true,
                    "None",
                    "https://www.allrecipes.com/thmb/81j6KlbHoHv-R7e1-s3vUB-JMak=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/7989559-4b139ba34ab34cbb926073511f30d88f.jpg"
                );
                menuItems.add(riceAndBeans);

                // Fixed the error in the database so that the price of Rice & Beans is 4.50 not 0.00.
                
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
                    "Gluten, Dairy",
                    "https://pastryliving.com/wp-content/uploads/2022/10/churros-featured-photo.jpg"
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
                    "Dairy",
                    "https://celebratingsweets.com/wp-content/uploads/2020/01/Mexican-Hot-Chocolate-3.jpg"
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
                    "None",
                    "https://i2.wp.com/www.downshiftology.com/wp-content/uploads/2020/04/Horchata-7.jpg"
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