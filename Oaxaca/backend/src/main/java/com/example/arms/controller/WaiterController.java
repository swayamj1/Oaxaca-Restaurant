package com.example.arms.controller;
import com.example.arms.dto.OrderItemRequest;
//import com.example.arms.controller.OrderItemRequest;
import com.example.arms.model.Order;
import com.example.arms.service.WaiterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for waiter-related operations.
 * 
 * Provides endpoints for waiters to manage orders, including
 * adding items to existing orders and retrieving item suggestions.
 */
@RestController
@RequestMapping("/api/waiters")
@CrossOrigin(origins = "*")
public class WaiterController {
    /** Service for handling waiter-specific operations. */
    private final WaiterService waiterService;

    /**
     * Constructor for dependency injection of WaiterService.
     *
     * @param waiterService Service providing waiter-related functionality
     */
    @Autowired
    public WaiterController(WaiterService waiterService) {
        this.waiterService = waiterService;
    }

    /**
     * Adds an additional item to an existing order.
     * 
     * This endpoint allows waiters to supplement an order with extra items
     * after it has been initially placed.
     *
     * @param orderId Unique identifier of the order to modify
     * @param orderItemRequest Details of the item to be added to the order
     * @return ResponseEntity containing the updated Order with the new item
     */
    @PostMapping("/orders/{orderId}/add-item")
    public ResponseEntity<Order> addItemToOrder(
            @PathVariable Long orderId,
            @RequestBody OrderItemRequest orderItemRequest) {
        Order updatedOrder = waiterService.addItemToOrder(orderId, orderItemRequest);
        return ResponseEntity.ok(updatedOrder);
    }

    /**
     * Retrieves suggested items for a specific order.
     * 
     * Generates recommendations for additional items based on the current
     * order's contents, potentially improving the customer's dining experience.
     *
     * @param orderId Unique identifier of the order to get suggestions for
     * @return ResponseEntity containing suggested items or an error message
     */
    @GetMapping("/orders/{orderId}/suggestions")
    public ResponseEntity<?> getSuggestedItems(@PathVariable Long orderId) {
        try {
            return ResponseEntity.ok(waiterService.getSuggestedItems(orderId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}