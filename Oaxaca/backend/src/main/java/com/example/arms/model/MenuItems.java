package com.example.arms.model;

import jakarta.persistence.*;


@Entity 
@Table(name = "menu_items")
public class MenuItems {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long item_id;

    private String name;
    private String description;
    private double price;
    private String category;
    private int calories;
    private boolean vegetarian;
    private boolean glutenFree;
    private boolean availability;

    @Enumerated(EnumType.STRING)
    private AllergyType allergy;

    public enum AllergyType {
        DAIRY,        // Dishes that contain dairy 
        FISH,    // Dishes that contain fish
        WHEAT,   // Dishes that contain wheat
        PEANUTS,    // Dishes that contain peanuts
        SOYBEANS,   // Dishes that contain soybeans
        MILK   // Dishes that contain milk
    } 

    protected MenuItems() {}

    private MenuItems(String name, String description, double price, String category, int calories, boolean vegetarian, boolean glutenFree, boolean availability, AllergyType allergy) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.calories = calories;
        this.vegetarian = vegetarian;
        this.glutenFree = glutenFree;
        this.availability = availability;
        this.allergy = allergy;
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

    public boolean isAvailabile() {
        return availability;
    }

    public void setAvailability(boolean availability) {
        this.availability = availability;
    }

    public AllergyType getAllergy() {
        return allergy;
    }

    public void setAllergy(AllergyType allergy) {
        this.allergy = allergy;
    }

}
