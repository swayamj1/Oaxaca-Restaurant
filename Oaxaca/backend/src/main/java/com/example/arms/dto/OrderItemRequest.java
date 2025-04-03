package com.example.arms.dto;

/**
 * Data Transfer Object (DTO) representing an item request within an order.
 * 
 * This class is used to transfer order item information between different 
 * layers of the application, such as from the client to the server.
 */
public class OrderItemRequest {
    /**
     * Unique identifier of the menu item being ordered.
     */
    private Long itemId;

    /**
     * Quantity of the specific menu item being ordered.
     */
    private int quantity;

    /**
     * Default no-argument constructor.
     * Allows for object creation without initial values.
     */
    public OrderItemRequest() {}

    /**
     * Constructs an OrderItemRequest with specified item ID and quantity.
     *
     * @param itemId Unique identifier of the menu item
     * @param quantity Number of items to be ordered
     */
    public OrderItemRequest(Long itemId, int quantity) {
        this.itemId = itemId;
        this.quantity = quantity;
    }

    /**
     * Retrieves the unique identifier of the menu item.
     *
     * @return The unique ID of the menu item
     */
    public Long getItemId() {
        return itemId;
    }

    /**
     * Sets the unique identifier for the menu item.
     *
     * @param itemId The unique ID of the menu item to set
     */
    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    /**
     * Retrieves the quantity of the menu item being ordered.
     *
     * @return The number of items to be ordered
     */
    public int getQuantity() {
        return quantity;
    }

    /**
     * Sets the quantity of the menu item being ordered.
     *
     * @param quantity The number of items to order
     */
    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }
}