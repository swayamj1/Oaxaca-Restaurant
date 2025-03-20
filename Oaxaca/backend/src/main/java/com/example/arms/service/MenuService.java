package com.example.arms.service;

import com.example.arms.model.MenuItems;
import com.example.arms.repository.MenuRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;

import java.util.List;

@Service
public class MenuService {
    private final MenuRepository menuRepository;

    public MenuService(MenuRepository menuRepository) {
        this.menuRepository = menuRepository;
    }

    public List<MenuItems> getAllMenuItems() {
        return menuRepository.findAll();
    }

    public Optional<MenuItems> getMenuItemById(Long item_id) {
    return menuRepository.findById(item_id);
    }

    public MenuItems addMenuItem(MenuItems item) {
        if (item.getImageUrl() == null || item.getImageUrl().isEmpty()) {
            item.setImageUrl("https://example.com/default-image.png"); 
        }
        return menuRepository.save(item);
    }

    public void deleteMenuItem(Long item_id) {
        menuRepository.deleteById(item_id);
    }

    public List<MenuItems> getAvailableMenuItems() {
        return menuRepository.findByAvailability(true);
    }

    public List<MenuItems> getVegetarianItems() {
        return menuRepository.findByVegetarian(true);
    }

    public List<MenuItems> getGlutenFreeItems() {
        return menuRepository.findByGlutenFree(true);
    }

    public List<MenuItems> getItemsByCategory(String category) {
        return menuRepository.findByCategory(category);
    }

    public List<MenuItems> getItemsByAllergens(List<String> allergens) {
        return menuRepository.findByAllergensIn(allergens);
    }
}
