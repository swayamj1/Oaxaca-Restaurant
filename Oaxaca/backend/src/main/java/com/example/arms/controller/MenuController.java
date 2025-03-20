package com.example.arms.controller;

import com.example.arms.model.MenuItems;
import com.example.arms.service.MenuService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Optional;

import java.util.List;

@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "*") 
public class MenuController {
    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping
    public List<MenuItems> getAllMenuItems() {
        return menuService.getAllMenuItems();
    }

    @GetMapping("/available")
    public List<MenuItems> getAvailableMenuItems() {
        return menuService.getAvailableMenuItems();
    }

    @PostMapping
    public MenuItems addMenuItem(@RequestBody MenuItems item) {
        if (item.getImageUrl() == null || item.getImageUrl().isEmpty()) {
            item.setImageUrl("https://example.com/default-image.png");
        }
        return menuService.addMenuItem(item);
    }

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

    @DeleteMapping("/{item_id}")
    public void deleteMenuItem(@PathVariable Long item_id) {
        menuService.deleteMenuItem(item_id);
    }


}
