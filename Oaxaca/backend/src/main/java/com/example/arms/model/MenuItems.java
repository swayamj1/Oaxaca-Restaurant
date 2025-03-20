package com.example.arms.model;

import java.util.Arrays;
import java.util.List;
import java.util.ArrayList;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.*;

/**
 * Represents a menu item in the restaurant management system.
 * Each menu item contains details such as name, description, price, category,
 * nutritional information, dietary restrictions, and availability.
 */

@Entity 
@Table(name = "menu_items")
public class MenuItems {
    /**
     * Unique identifier for each menu item.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long item_id;

     /**
     * Name of the menu item.
     */
    private String name;

    /**
     * Description of the menu item.
     */
    private String description;

    /**
     * Price of the menu item.
     */
    private double price;

    /**
     * Category of the menu item (e.g., appetizer, main course, dessert).
     */
    private String category;

    /**
     * Number of calories in the menu item.
     */
    private int calories;

    /**
     * Indicates if the menu item is vegetarian.
     */
    private boolean vegetarian;

    /**
     * Indicates if the menu item is gluten-free.
     */
    private boolean glutenFree;

    /**
     * Indicates if the menu item is currently available.
     */
    @JsonProperty("available")
    private boolean availability;

    /**
     * Allergens associated with the menu item as a comma-separated string.
     */
    private String allergens;

    /**
     * URL of the image which will represent the dish.
     */
    @Column(name = "imageUrl")
    private String imageUrl;

    /**
     * Default constructor for Menu Items.
     */
    protected MenuItems() {}

    /**
     * Constructor to initialize a menu item with all attributes.
     * 
     * @param name        The name of the menu item.
     * @param description The description of the menu item.
     * @param price       The price of the menu item.
     * @param category    The category of the menu item.
     * @param calories    The calorie count of the menu item.
     * @param vegetarian  Whether the item is vegetarian.
     * @param glutenFree  Whether the item is gluten-free.
     * @param availability Whether the item is available.
     * @param allergens   The allergens as a list of strings.
     */
    
    public MenuItems(String name, String description, double price, String category, int calories, boolean vegetarian, boolean glutenFree, boolean availability, List<String> allergens, String imageUrl) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.calories = calories;
        this.vegetarian = vegetarian;
        this.glutenFree = glutenFree;
        this.availability = availability;
        this.allergens = allergens != null ? String.join(", ", allergens) : "";
        this.imageUrl = imageUrl;
    }

    /**
     * Constructor to initialize a menu item with allergens as a string.
     */
    public MenuItems(String name, String description, double price, String category, int calories, boolean vegetarian, boolean glutenFree, boolean availability, String allergens, String imageUrl) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.calories = calories;
        this.vegetarian = vegetarian;
        this.glutenFree = glutenFree;
        this.availability = availability;
        this.allergens = allergens;
        this.imageUrl = imageUrl;

    }

    // Getter and Setter methods.
    public long getItem_id() {
        return item_id;
    }
    
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public int getCalories() {
        return calories;
    }

    public void setCalories(int calories) {
        this.calories = calories;
    }

    public boolean isVegetarian() {
        return vegetarian;
    }

    public void setVegetarian(boolean vegetarian) {
        this.vegetarian = vegetarian;
    }

    public boolean isGlutenFree() {
        return glutenFree;
    }

    public void setGlutenFree(boolean glutenFree) {
        this.glutenFree = glutenFree;
    }

    public boolean isAvailable() {
        return availability;
    }

    public void setAvailability(boolean availability) {
        this.availability = availability;
    }

    public String getAllergens() {
        return allergens;
    }

    public void setAllergens(String allergens) {
        this.allergens = allergens;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    /**
     * Get allergens as a list of strings.
     */
    @Transient
    public List<String> getAllergensList() {
        if (allergens == null || allergens.isEmpty()) {
            return new ArrayList<>();
        }
        return Arrays.asList(allergens.split("\\s*,\\s*"));
    }

    /**
     * Set allergens from a list of strings.
     */
    public void setAllergensList(List<String> allergensList) {
        this.allergens = allergensList != null ? String.join(", ", allergensList) : "";
    }
}
