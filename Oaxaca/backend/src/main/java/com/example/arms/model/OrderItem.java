package com.example.arms.model;

import jakarta.persistence.*;

/**
 * Represents an item in a customer order.
 */
@Entity
@Table(name = "order_items")
public class OrderItem {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderItemId;
    
    @ManyToOne
    @JoinColumn(name = "item_id")
    private MenuItems menuItem;
    
    private Integer quantity;
    
    private Double price;
    
    @Enumerated(EnumType.STRING)
    private OrderItemStatus status;
    
    private String specialInstructions;
    
    // Enum for order item status
    public enum OrderItemStatus {
        PENDING, PREPARING, READY, SERVED
    }
    
    // Default constructor
    public OrderItem() {
        this.status = OrderItemStatus.PENDING;
    }
    
    // Constructor with menu item and quantity
    public OrderItem(MenuItems menuItem, Integer quantity) {
        this();
        this.menuItem = menuItem;
        this.quantity = quantity;
        this.price = menuItem.getPrice();
    }
    
    // Getters and setters
    public Long getOrderItemId() {
        return orderItemId;
    }
    
    public void setOrderItemId(Long orderItemId) {
        this.orderItemId = orderItemId;
    }
    
    public MenuItems getMenuItem() {
        return menuItem;
    }
    
    public void setMenuItem(MenuItems menuItem) {
        this.menuItem = menuItem;
        this.price = menuItem.getPrice();
    }
    
    public Integer getQuantity() {
        return quantity;
    }
    
    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
    
    public Double getPrice() {
        return price;
    }
    
    public void setPrice(Double price) {
        this.price = price;
    }
    
    public OrderItemStatus getStatus() {
        return status;
    }
    
    public void setStatus(OrderItemStatus status) {
        this.status = status;
    }
    
    public String getSpecialInstructions() {
        return specialInstructions;
    }
    
    public void setSpecialInstructions(String specialInstructions) {
        this.specialInstructions = specialInstructions;
    }
    
    // Calculate total price for this item
    public Double getTotalPrice() {
        return price * quantity;
    }
} 