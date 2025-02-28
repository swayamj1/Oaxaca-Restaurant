package com.example.arms.controller;

import com.example.arms.model.Customer;
import com.example.arms.model.RestaurantTable;
import com.example.arms.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "*")
public class CustomerController {

    private final CustomerService customerService;
    
    @Autowired
    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    // Endpoint to get the current customer
    @GetMapping("/current")
    public ResponseEntity<Customer> getCurrentCustomer() {
        Customer customer = customerService.getCurrentCustomer();
        return ResponseEntity.ok(customer);
    }

    // Endpoint for the current customer to occupy a table
    @PostMapping("/occupy/{tableNumber}")
    public ResponseEntity<RestaurantTable> occupyTable(@PathVariable int tableNumber) {
        RestaurantTable table = customerService.occupyTable(tableNumber);
        return ResponseEntity.ok(table);
    }

    // Endpoint for the current customer to call a waiter
    @PostMapping("/call-waiter/{tableNumber}")
    public ResponseEntity<RestaurantTable> callWaiter(@PathVariable int tableNumber) {
        RestaurantTable table = customerService.callWaiter(tableNumber);
        return ResponseEntity.ok(table);
    }
}
