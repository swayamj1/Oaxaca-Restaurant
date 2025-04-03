package com.example.arms.controller;

import com.example.arms.model.Customer;
import com.example.arms.model.RestaurantTable;
import com.example.arms.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller for managing customer operations.
 * Provides endpoints for customer management and table interactions.
 */
@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "*")
public class CustomerController {
    
    private final CustomerService customerService;
    
    /**
     * Constructs a new CustomerController with the provided CustomerService.
     *
     * @param customerService the service for handling customer-related operations
     */
    @Autowired
    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    /**
     * Retrieves information about the current customer.
     *
     * @return ResponseEntity containing the current customer information
     */
    @GetMapping("/current")
    public ResponseEntity<Customer> getCurrentCustomer() {
        Customer customer = customerService.getCurrentCustomer();
        return ResponseEntity.ok(customer);
    }

    /**
     * Endpoint for the current customer to occupy a table.
     * Updates the table status to indicate it is occupied by the current customer.
     *
     * @param tableNumber the number of the table to be occupied
     * @return ResponseEntity containing the updated table information
     */
    @PostMapping("/occupy/{tableNumber}")
    public ResponseEntity<RestaurantTable> occupyTable(@PathVariable int tableNumber) {
        RestaurantTable table = customerService.occupyTable(tableNumber);
        return ResponseEntity.ok(table);
    }

    /**
     * Endpoint for the current customer to request assistance from waitstaff.
     * Updates the table status to indicate help is needed.
     *
     * @param tableNumber the number of the table requesting waitstaff assistance
     * @return ResponseEntity containing the updated table information
     */
    @PostMapping("/call-waiter/{tableNumber}")
    public ResponseEntity<RestaurantTable> callWaiter(@PathVariable int tableNumber) {
        RestaurantTable table = customerService.callWaiter(tableNumber);
        return ResponseEntity.ok(table);
    }
}
