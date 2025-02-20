package com.example.arms.model;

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
    private boolean availability;

    /**
     * Specifies any potential Allergens associated with the menu item.
     */

    @Enumerated(EnumType.STRING)
    private allergensType allergens;

    /**
     * Enum representing different types of Allergens.
     */

    public enum allergensType {
        DAIRY,        // Dishes that contain dairy 
        FISH,    // Dishes that contain fish
        WHEAT,   // Dishes that contain wheat
        PEANUTS,    // Dishes that contain peanuts
        SOYBEANS,   // Dishes that contain soybeans
        MILK   // Dishes that contain milk
    } 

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
     * @param allergens     The Allergens type associated with the menu item.
     */
    
    public MenuItems(String name, String description, double price, String category, int calories, boolean vegetarian, boolean glutenFree, boolean availability, allergensType allergens) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.calories = calories;
        this.vegetarian = vegetarian;
        this.glutenFree = glutenFree;
        this.availability = availability;
        this.allergens = allergens;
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

    public allergensType getAllergens() {
        return allergens;
    }

    public void setAllergens(allergensType allergens) {
        this.allergens = allergens;
    }

}
