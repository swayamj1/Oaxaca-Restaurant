package com.example.arms.controller;

import com.example.arms.dto.OrderItemRequest;
import com.example.arms.model.Order;
import com.example.arms.service.WaiterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/waiters")
@CrossOrigin(origins = "*")
public class WaiterController {

    private final WaiterService waiterService;

    @Autowired
    public WaiterController(WaiterService waiterService) {
        this.waiterService = waiterService;
    }

    // Endpoint to add an extra item to an existing order
    @PostMapping("/orders/{orderId}/add-item")
    public ResponseEntity<Order> addItemToOrder(
            @PathVariable Long orderId,
            @RequestBody OrderItemRequest orderItemRequest) {
        Order updatedOrder = waiterService.addItemToOrder(orderId, orderItemRequest);
        return ResponseEntity.ok(updatedOrder);
    }

    // New endpoint to get suggested items for an order
    @GetMapping("/orders/{orderId}/suggestions")
    public ResponseEntity<?> getSuggestedItems(@PathVariable Long orderId) {
        try {
            return ResponseEntity.ok(waiterService.getSuggestedItems(orderId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
