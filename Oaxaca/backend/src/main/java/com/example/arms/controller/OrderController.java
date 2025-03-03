<<<<<<< HEAD
package example.arms.controller;

import org.springframework.web.bind.annotation.RestController;
import example.arms.repository.NotifyWaiterRepository;
import example.arms.repository.OrderRepository;
/**
 * A rest controller handles rate instances.
 */
@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "*") 
public class OrderController {
  private final OrderRepository orderRepository;
  private final NotifyWaiterRepository notifyWaiterRepository;

  public OrderController(OrderRepository orderRepository,
      NotifyWaiterRepository notifyWaiterRepository) {
    this.orderRepository = orderRepository;
    this.notifyWaiterRepository = notifyWaiterRepository;

  }

}
=======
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

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {
    
    private final OrderService orderService;
    
    @Autowired
    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }
    
    // Retrieve all orders in the system
    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }
    
    // Get a specific order by its ID
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Optional<Order> order = orderService.getOrderById(id);
        return order.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    // Get all orders for a specific table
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
    
    // I'm fetching the most recent order for a table here
    @GetMapping("/table/{tableNumber}/recent")
    public ResponseEntity<Order> getRecentOrderForTable(@PathVariable Integer tableNumber) {
        Optional<Order> order = orderService.getRecentOrderForTable(tableNumber);
        return order.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    // This endpoint creates a new order from the cart items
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
    
    // Used to update the status of an existing order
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
    
    // Handles order cancellation requests
    @PutMapping("/{id}/cancel")
    public ResponseEntity<Order> cancelOrder(@PathVariable Long id) {
        Order cancelledOrder = orderService.cancelOrder(id);
        if (cancelledOrder != null) {
            return ResponseEntity.ok(cancelledOrder);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    // Removes all order history for a specific table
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
>>>>>>> c9ca2b9b1fd8fa567d421635374645dc7f895eaa
