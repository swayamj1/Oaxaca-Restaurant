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
     *
     * @param name        The name of the menu item.
     * @param description The description of the menu item.
     * @param price       The price of the menu item.
     * @param category    The category of the menu item.
     * @param calories    The calorie count of the menu item.
     * @param vegetarian  Whether the item is vegetarian.
     * @param glutenFree  Whether the item is gluten-free.
     * @param availability Whether the item is available.
     * @param allergens   The allergens as a string.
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

        /**
     * Gets the unique identifier of the item.
     * @return the item ID.
     */
    public long getItem_id() {
        return item_id;
    }

    /**
     * Gets the name of the item.
     * @return the name of the item.
     */
    public String getName() {
        return name;
    }

    /**
     * Sets the name of the item.
     * @param name the new name of the item.
     */
    public void setName(String name) {
        this.name = name;
    }

    /**
     * Gets the description of the item.
     * @return the description of the item.
     */
    public String getDescription() {
        return description;
    }

    /**
     * Sets the description of the item.
     * @param description the new description of the item.
     */
    public void setDescription(String description) {
        this.description = description;
    }

    /**
     * Gets the price of the item.
     * @return the price of the item.
     */
    public double getPrice() {
        return price;
    }

    /**
     * Sets the price of the item.
     * @param price the new price of the item.
     */
    public void setPrice(double price) {
        this.price = price;
    }

    /**
     * Gets the category of the item.
     * @return the category of the item.
     */
    public String getCategory() {
        return category;
    }

    /**
     * Sets the category of the item.
     * @param category the new category of the item.
     */
    public void setCategory(String category) {
        this.category = category;
    }

    /**
     * Gets the calorie count of the item.
     * @return the number of calories.
     */
    public int getCalories() {
        return calories;
    }

    /**
     * Sets the calorie count of the item.
     * @param calories the new calorie count.
     */
    public void setCalories(int calories) {
        this.calories = calories;
    }

    /**
     * Checks if the item is vegetarian.
     * @return true if the item is vegetarian, false otherwise.
     */
    public boolean isVegetarian() {
        return vegetarian;
    }

    /**
     * Sets whether the item is vegetarian.
     * @param vegetarian true if the item is vegetarian, false otherwise.
     */
    public void setVegetarian(boolean vegetarian) {
        this.vegetarian = vegetarian;
    }

    /**
     * Checks if the item is gluten-free.
     * @return true if the item is gluten-free, false otherwise.
     */
    public boolean isGlutenFree() {
        return glutenFree;
    }

    /**
     * Sets whether the item is gluten-free.
     * @param glutenFree true if the item is gluten-free, false otherwise.
     */
    public void setGlutenFree(boolean glutenFree) {
        this.glutenFree = glutenFree;
    }

    /**
     * Checks if the item is currently available.
     * @return true if the item is available, false otherwise.
     */
    public boolean isAvailable() {
        return availability;
    }

    /**
     * Sets the availability status of the item.
     * @param availability true if the item is available, false otherwise.
     */
    public void setAvailability(boolean availability) {
        this.availability = availability;
    }

    /**
     * Gets the allergens associated with the item.
     * @return a string containing allergen information.
     */
    public String getAllergens() {
        return allergens;
    }

    /**
     * Sets the allergen information for the item.
     * @param allergens a string containing allergen details.
     */
    public void setAllergens(String allergens) {
        this.allergens = allergens;
    }

    /**
     * Gets the URL of the item's image.
     * @return the URL of the item's image.
     */
    public String getImageUrl() {
        return imageUrl;
    }

    /**
     * Sets the URL of the item's image.
     * @param imageUrl the new image URL.
     */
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
