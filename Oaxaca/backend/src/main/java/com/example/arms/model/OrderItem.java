package com.example.arms.model;

import jakarta.persistence.*;

/**
 * Represents an item within a customer order.
 */
@Entity
@Table(name = "order_items")
public class OrderItem {

    /**
     * The unique identifier for the order item.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderItemId;

    /**
     * The menu item associated with this order item.
     */
    @ManyToOne
    @JoinColumn(name = "item_id")
    private MenuItems menuItem;

    /**
     * The quantity of the menu item ordered.
     */
    private Integer quantity;

    /**
     * The price of a single unit of the menu item.
     */
    private Double price;

    /**
     * The current status of the order item.
     */
    @Enumerated(EnumType.STRING)
    private OrderItemStatus status;

    /**
     * Special instructions provided by the customer for this item.
     */
    private String specialInstructions;

    /**
     * Enum representing the possible statuses of an order item.
     */
    public enum OrderItemStatus {
        PENDING, PREPARING, READY, SERVED
    }

    /**
     * Default constructor that initializes the order item with default values.
     * The status is set to PENDING.
     */
    public OrderItem() {
        this.status = OrderItemStatus.PENDING;
    }

    /**
     * Constructs an order item with a specified menu item and quantity.
     * @param menuItem The menu item being ordered.
     * @param quantity The quantity of the menu item ordered.
     */
    public OrderItem(MenuItems menuItem, Integer quantity) {
        this();
        this.menuItem = menuItem;
        this.quantity = quantity;
        this.price = menuItem.getPrice();
    }

    /**
     * Gets the unique ID of this order item.
     * @return The order item ID.
     */
    public Long getOrderItemId() {
        return orderItemId;
    }

    /**
     * Sets the unique ID of this order item.
     * @param orderItemId The new order item ID.
     */
    public void setOrderItemId(Long orderItemId) {
        this.orderItemId = orderItemId;
    }

    /**
     * Gets the menu item associated with this order item.
     * @return The menu item.
     */
    public MenuItems getMenuItem() {
        return menuItem;
    }

    /**
     * Sets the menu item for this order item and updates the price.
     * @param menuItem The new menu item.
     */
    public void setMenuItem(MenuItems menuItem) {
        this.menuItem = menuItem;
        this.price = menuItem.getPrice();
    }

    /**
     * Gets the quantity of the menu item ordered.
     * @return The quantity ordered.
     */
    public Integer getQuantity() {
        return quantity;
    }

    /**
     * Sets the quantity of the menu item ordered.
     * @param quantity The new quantity.
     */
    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    /**
     * Gets the price of a single unit of the menu item.
     * @return The unit price.
     */
    public Double getPrice() {
        return price;
    }

    /**
     * Sets the price of a single unit of the menu item.
     * @param price The new price.
     */
    public void setPrice(Double price) {
        this.price = price;
    }

    /**
     * Gets the current status of this order item.
     * @return The order item status.
     */
    public OrderItemStatus getStatus() {
        return status;
    }

    /**
     * Sets the status of this order item.
     * @param status The new status.
     */
    public void setStatus(OrderItemStatus status) {
        this.status = status;
    }

    /**
     * Gets any special instructions provided for this order item.
     * @return The special instructions.
     */
    public String getSpecialInstructions() {
        return specialInstructions;
    }

    /**
     * Sets special instructions for this order item.
     * @param specialInstructions The new special instructions.
     */
    public void setSpecialInstructions(String specialInstructions) {
        this.specialInstructions = specialInstructions;
    }

    /**
     * Calculates the total price for this order item.
     * @return The total price (unit price * quantity).
     */
    public Double getTotalPrice() {
        return price * quantity;
    }
}
