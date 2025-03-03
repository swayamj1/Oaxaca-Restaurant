package com.example.arms.controller;

import com.example.arms.model.MenuItems;
import com.example.arms.service.MenuService;
import org.springframework.web.bind.annotation.*;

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

    @DeleteMapping("/{item_id}")
    public void deleteMenuItem(@PathVariable Long item_id) {
        menuService.deleteMenuItem(item_id);
    }


}
