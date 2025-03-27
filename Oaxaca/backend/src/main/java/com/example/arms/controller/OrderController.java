package com.example.arms.controller;
import com.example.arms.model.Order;
import com.example.arms.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * REST Controller for managing restaurant orders.
 * 
 * Provides comprehensive endpoints for order-related operations including:
 * - Retrieving orders
 * - Creating new orders
 * - Updating order status
 * - Cancelling orders
 * - Managing order history for tables
 */
@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {
    
    /** Service for handling order-related operations. */
    private final OrderService orderService;
    
    /**
     * Constructor for dependency injection of OrderService.
     *
     * @param orderService Service providing order management functionality
     */
    @Autowired
    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }
    
    /**
     * Retrieves all orders in the system.
     *
     * @return List of all Order objects
     */
    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }
    
    /**
     * Retrieves a specific order by its unique identifier.
     *
     * @param id Unique identifier of the order
     * @return ResponseEntity containing the Order if found, or not found status
     */
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Optional<Order> order = orderService.getOrderById(id);
        return order.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Retrieves all orders associated with a specific table number.
     * 
     * Includes logging for debugging purposes.
     *
     * @param tableNumber Number of the table to retrieve orders for
     * @return List of Order objects for the specified table
     */
    @GetMapping("/table/{tableNumber}")
    public List<Order> getOrdersByTable(@PathVariable Integer tableNumber) {
        try {
            System.out.println("Fetching orders for table: " + tableNumber);
            List<Order> orders = orderService.getOrdersByTable(tableNumber);
            System.out.println("Found " + orders.size() + " orders for table " + tableNumber);
            
            // Log order details for debugging
            for (Order order : orders) {
                System.out.println("Order #" + order.getOrderId() + 
                                  " created at: " + order.getCreatedAt() + 
                                  " status: " + order.getStatus());
            }
            
            return orders;
        } catch (Exception e) {
            System.err.println("Error getting orders for table " + tableNumber + ": " + e.getMessage());
            e.printStackTrace();
            return List.of(); // Return empty list on error
        }
    }
    
    /**
     * Retrieves the most recent order for a specific table.
     *
     * @param tableNumber Number of the table to find the recent order for
     * @return ResponseEntity containing the most recent Order or not found status
     */
    @GetMapping("/table/{tableNumber}/recent")
    public ResponseEntity<Order> getRecentOrderForTable(@PathVariable Integer tableNumber) {
        Optional<Order> order = orderService.getRecentOrderForTable(tableNumber);
        return order.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    /**
     * Creates a new order from cart items.
     * 
     * Processes an order request including table number, items, and optional special instructions.
     *
     * @param orderRequest Map containing order details (tableNumber, items, specialInstructions)
     * @return ResponseEntity with the newly created Order or an error status
     */
    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody Map<String, Object> orderRequest) {
        try {
            // Extract data from request
            System.out.println("Received order request: " + orderRequest);
            
            Integer tableNumber = (Integer) orderRequest.get("tableNumber");
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> cartItems = (List<Map<String, Object>>) orderRequest.get("items");
            String specialInstructions = (String) orderRequest.getOrDefault("specialInstructions", "");
            
            System.out.println("Processing order for table: " + tableNumber + " with " + cartItems.size() + " items");
            
            // Create order
            Order newOrder = orderService.createOrderFromCart(tableNumber, cartItems, specialInstructions);
            
            System.out.println("Order created successfully with ID: " + newOrder.getOrderId());
            return ResponseEntity.status(HttpStatus.CREATED).body(newOrder);
        } catch (Exception e) {
            System.err.println("Error creating order: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    /**
     * Updates the status of an existing order.
     *
     * @param id Unique identifier of the order to update
     * @param statusUpdate Map containing the new status
     * @return ResponseEntity with the updated Order or an error status
     */
    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> statusUpdate) {
        
        try {
            String statusStr = statusUpdate.get("status");
            Order.OrderStatus status = Order.OrderStatus.valueOf(statusStr.toUpperCase());
            
            Order updatedOrder = orderService.updateOrderStatus(id, status);
            if (updatedOrder != null) {
                return ResponseEntity.ok(updatedOrder);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    /**
     * Cancels a specific order.
     *
     * @param id Unique identifier of the order to cancel
     * @return ResponseEntity with the cancelled Order or not found status
     */
    @PutMapping("/{id}/cancel")
    public ResponseEntity<Order> cancelOrder(@PathVariable Long id) {
        Order cancelledOrder = orderService.cancelOrder(id);
        if (cancelledOrder != null) {
            return ResponseEntity.ok(cancelledOrder);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    /**
     * Removes all order history for a specific table.
     * 
     * Deletes all existing orders associated with the given table number.
     *
     * @param tableNumber Number of the table to flush order history for
     * @return ResponseEntity with a success message or error details
     */
    @PostMapping("/table/{tableNumber}/flush")
    public ResponseEntity<?> flushOrderHistoryForTable(@PathVariable Integer tableNumber) {
        try {
            System.out.println("Request to flush order history for table: " + tableNumber);
            List<Order> flushedOrders = orderService.flushOrderHistoryForTable(tableNumber);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Successfully deleted " + flushedOrders.size() + " orders for table " + tableNumber);
            response.put("flushedOrdersCount", flushedOrders.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.err.println("Error flushing order history for table " + tableNumber + ": " + e.getMessage());
            e.printStackTrace();
            
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Failed to flush order history: " + e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
}