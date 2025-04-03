package com.example.arms.controller;

import com.example.arms.model.MenuItems;
import com.example.arms.service.MenuService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Optional;

import java.util.List;

/**
 * REST controller for handling menu item operations.
 * Provides endpoints for creating, reading, updating, and deleting menu items.
 */
@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "*")
public class MenuController {
    private final MenuService menuService;

    /**
     * Constructs a new MenuController with the provided MenuService.
     *
     * @param menuService the service for handling menu item business logic
     */
    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    /**
     * Retrieves all menu items from the system.
     *
     * @return a list of all menu items
     */
    @GetMapping
    public List<MenuItems> getAllMenuItems() {
        return menuService.getAllMenuItems();
    }

    /**
     * Retrieves only available menu items from the system.
     *
     * @return a list of available menu items
     */
    @GetMapping("/available")
    public List<MenuItems> getAvailableMenuItems() {
        return menuService.getAvailableMenuItems();
    }

    /**
     * Adds a new menu item to the system.
     * If no image URL is provided, a default image URL will be assigned.
     *
     * @param item the menu item to add
     * @return the added menu item with generated ID
     */
    @PostMapping
    public MenuItems addMenuItem(@RequestBody MenuItems item) {
        if (item.getImageUrl() == null || item.getImageUrl().isEmpty()) {
            item.setImageUrl("https://example.com/default-image.png");
        }
        return menuService.addMenuItem(item);
    }

    /**
     * Updates an existing menu item in the system.
     *
     * @param item_id the ID of the menu item to update
     * @param updatedItem the updated menu item data
     * @return ResponseEntity containing the updated menu item if found, or 404 if not found
     */
    @PutMapping("/{item_id}")
    public ResponseEntity<MenuItems> updateMenuItem(@PathVariable Long item_id, @RequestBody MenuItems updatedItem) {
        Optional<MenuItems> existingItem = menuService.getMenuItemById(item_id);
        
        if (existingItem.isPresent()) {
            MenuItems item = existingItem.get();
            item.setName(updatedItem.getName());
            item.setPrice(updatedItem.getPrice());
            item.setCategory(updatedItem.getCategory());
            item.setAllergens(updatedItem.getAllergens());
            item.setCalories(updatedItem.getCalories());
            item.setDescription(updatedItem.getDescription());
            item.setVegetarian(updatedItem.isVegetarian());
            item.setGlutenFree(updatedItem.isGlutenFree());
            item.setAvailability(updatedItem.isAvailable());

            return ResponseEntity.ok(menuService.addMenuItem(item)); // Save updated item
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Deletes a menu item from the system.
     *
     * @param item_id the ID of the menu item to delete
     */
    @DeleteMapping("/{item_id}")
    public void deleteMenuItem(@PathVariable Long item_id) {
        menuService.deleteMenuItem(item_id);
    }


}
