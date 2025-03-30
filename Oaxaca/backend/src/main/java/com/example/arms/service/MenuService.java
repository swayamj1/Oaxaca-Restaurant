package com.example.arms.service;

import com.example.arms.model.MenuItems;
import com.example.arms.repository.MenuRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;

import java.util.List;

/**
 * Service class for handling business logic related to {@link MenuItems}.
 * Provides methods to manage menu items, including retrieval, addition, and deletion.
 */
@Service
public class MenuService {
    private final MenuRepository menuRepository;

    /**
     * Constructor for {@link MenuService}.
     * @param menuRepository the repository used to access menu items
     */
    public MenuService(MenuRepository menuRepository) {
        this.menuRepository = menuRepository;
    }

    /**
     * Retrieves all menu items.
     * @return a list of all menu items
     */
    public List<MenuItems> getAllMenuItems() {
        return menuRepository.findAll();
    }

    /**
     * Retrieves a menu item by its ID.
     * @param item_id the ID of the menu item
     * @return an {@link Optional} containing the menu item if found, otherwise empty
     */
    public Optional<MenuItems> getMenuItemById(Long item_id) {
        return menuRepository.findById(item_id);
    }

    /**
     * Adds a new menu item to the repository. If no image URL is provided, a default image is set.
     * @param item the menu item to add
     * @return the saved menu item
     */
    public MenuItems addMenuItem(MenuItems item) {
        if (item.getImageUrl() == null || item.getImageUrl().isEmpty()) {
            item.setImageUrl("https://example.com/default-image.png"); 
        }
        return menuRepository.save(item);
    }

    /**
     * Deletes a menu item by its ID.
     * @param item_id the ID of the menu item to delete
     */
    public void deleteMenuItem(Long item_id) {
        menuRepository.deleteById(item_id);
    }

    /**
     * Retrieves all available menu items.
     * @return a list of available menu items
     */
    public List<MenuItems> getAvailableMenuItems() {
        return menuRepository.findByAvailability(true);
    }

    /**
     * Retrieves all vegetarian menu items.
     * @return a list of vegetarian menu items
     */
    public List<MenuItems> getVegetarianItems() {
        return menuRepository.findByVegetarian(true);
    }

    /**
     * Retrieves all gluten-free menu items.
     * @return a list of gluten-free menu items
     */
    public List<MenuItems> getGlutenFreeItems() {
        return menuRepository.findByGlutenFree(true);
    }

    /**
     * Retrieves menu items by category.
     * @param category the category of the menu items
     * @return a list of menu items in the specified category
     */
    public List<MenuItems> getItemsByCategory(String category) {
        return menuRepository.findByCategory(category);
    }

    /**
     * Retrieves menu items that contain any of the specified allergens.
     * @param allergens a list of allergens to check for
     * @return a list of menu items containing any of the specified allergens
     */
    public List<MenuItems> getItemsByAllergens(List<String> allergens) {
        return menuRepository.findByAllergensIn(allergens);
    }
}
