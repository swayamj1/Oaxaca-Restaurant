package com.example.arms.repository;

import com.example.arms.model.MenuItems;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MenuRepository extends JpaRepository<MenuItems, Long> {
    
    List<MenuItems> findByName(String name);

    List<MenuItems> findByCategory(String category);

    List<MenuItems> findByVegetarian(boolean vegetarian);

    List<MenuItems> findByGlutenFree(boolean glutenFree);

    List<MenuItems> findByAllergens(MenuItems.allergensType allergens);

    List<MenuItems> findByAvailability(boolean availability);
}
