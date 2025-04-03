package com.example.arms.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Represents an order placed by a customer in the restaurant management system.
 */
@Entity
@Table(name = "orders")
public class Order {

    /**
     * The unique identifier for the order.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderId;

    /**
     * The table number associated with the order.
     */
    private Integer tableNumber;

    /**
     * The current status of the order.
     */
    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    /**
     * The total price of the order.
     */
    private Double totalPrice;

    /**
     * The timestamp when the order was created.
     */
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    /**
     * The timestamp when the order was last updated.
     */
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    /**
     * The list of items included in the order.
     */
    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "order_id")
    private List<OrderItem> items = new ArrayList<>();

    /**
     * Special instructions provided by the customer for the order.
     */
    private String specialInstructions;

    /**
     * Enum representing the possible statuses of an order.
     */
    public enum OrderStatus {
        PENDING, CONFIRMED, IN_PROGRESS, READY, DELIVERED, CANCELLED
    }

    /**
     * Default constructor that initializes the order with default values.
     * The status is set to PENDING, and timestamps are recorded.
     */
    public Order() {
        this.status = OrderStatus.PENDING;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    /**
     * Constructs an order with a specified table number.
     * @param tableNumber the table number associated with the order.
     */
    public Order(Integer tableNumber) {
        this();
        this.tableNumber = tableNumber;
    }

    /**
     * Gets the unique order ID.
     * @return the order ID.
     */
    public Long getOrderId() {
        return orderId;
    }

    /**
     * Sets the order ID.
     * @param orderId the new order ID.
     */
    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    /**
     * Gets the table number associated with the order.
     * @return the table number.
     */
    public Integer getTableNumber() {
        return tableNumber;
    }

    /**
     * Sets the table number for the order.
     * @param tableNumber the new table number.
     */
    public void setTableNumber(Integer tableNumber) {
        this.tableNumber = tableNumber;
    }

    /**
     * Gets the current status of the order.
     * @return the order status.
     */
    public OrderStatus getStatus() {
        return status;
    }

    /**
     * Sets the status of the order and updates the last modified timestamp.
     * @param status the new order status.
     */
    public void setStatus(OrderStatus status) {
        this.status = status;
        this.updatedAt = LocalDateTime.now();
    }

    /**
     * Gets the total price of the order.
     * @return the total price.
     */
    public Double getTotalPrice() {
        return totalPrice;
    }

    /**
     * Sets the total price of the order.
     * @param totalPrice the new total price.
     */
    public void setTotalPrice(Double totalPrice) {
        this.totalPrice = totalPrice;
    }

    /**
     * Gets the timestamp when the order was created.
     * @return the creation timestamp.
     */
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    /**
     * Sets the timestamp when the order was created.
     * @param createdAt the creation timestamp.
     */
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    /**
     * Gets the timestamp when the order was last updated.
     * @return the last update timestamp.
     */
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    /**
     * Sets the timestamp when the order was last updated.
     * @param updatedAt the last update timestamp.
     */
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    /**
     * Gets the list of items in the order.
     * @return a list of order items.
     */
    public List<OrderItem> getItems() {
        return items;
    }

    /**
     * Sets the list of items in the order.
     * @param items the new list of order items.
     */
    public void setItems(List<OrderItem> items) {
        this.items = items;
    }

    /**
     * Adds an item to the order and recalculates the total price.
     * @param item the item to be added.
     */
    public void addItem(OrderItem item) {
        this.items.add(item);
        // Recalculate total price
        calculateTotalPrice();
    }

    /**
     * Gets any special instructions provided for the order.
     * @return the special instructions.
     */
    public String getSpecialInstructions() {
        return specialInstructions;
    }

    /**
     * Sets special instructions for the order.
     * @param specialInstructions the new special instructions.
     */
    public void setSpecialInstructions(String specialInstructions) {
        this.specialInstructions = specialInstructions;
    }

    /**
     * Calculates the total price based on the items in the order.
     */
    public void calculateTotalPrice() {
        this.totalPrice = items.stream()
            .mapToDouble(item -> item.getPrice() * item.getQuantity())
            .sum();
    }
}
