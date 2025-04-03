package com.example.arms.repository;

import com.example.arms.model.MenuItems;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository interface for managing {@link MenuItems} entities.
 * Provides methods to perform CRUD operations and custom queries on the menu items.
 */
@Repository
public interface MenuRepository extends JpaRepository<MenuItems, Long> {
    
    /**
     * Finds menu items by their name.
     * @param name the name of the menu item
     * @return a list of menu items with the specified name
     */
    List<MenuItems> findByName(String name);

    /**
     * Finds menu items by their category.
     * @param category the category of the menu item
     * @return a list of menu items in the specified category
     */
    List<MenuItems> findByCategory(String category);

    /**
     * Finds menu items that are vegetarian.
     * @param vegetarian true if the item is vegetarian, false otherwise
     * @return a list of vegetarian menu items
     */
    List<MenuItems> findByVegetarian(boolean vegetarian);

    /**
     * Finds menu items that are gluten-free.
     * @param glutenFree true if the item is gluten-free, false otherwise
     * @return a list of gluten-free menu items
     */
    List<MenuItems> findByGlutenFree(boolean glutenFree);

    /**
     * Finds menu items that contain any of the specified allergens.
     * @param allergens a list of allergens to check for
     * @return a list of menu items that contain any of the specified allergens
     */
    List<MenuItems> findByAllergensIn(List<String> allergens);

    /**
     * Finds menu items based on their availability.
     * @param availability true if the item is available, false otherwise
     * @return a list of available or unavailable menu items based on the input
     */
    List<MenuItems> findByAvailability(boolean availability);
}
