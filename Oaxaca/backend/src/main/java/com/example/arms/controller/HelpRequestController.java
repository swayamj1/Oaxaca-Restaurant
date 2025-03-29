package com.example.arms.controller;

import com.example.arms.model.RestaurantTable;
import com.example.arms.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

import java.util.HashMap;
import java.util.Map;

/**
 * REST controller for handling customer help requests.
 * Provides endpoints for customers to request assistance from waitstaff.
 */
@RestController
@RequestMapping("/api/help-requests")
@CrossOrigin(origins = "*")
public class HelpRequestController {
    
    private final CustomerService customerService;
    
    /**
     * Constructs a new HelpRequestController with the provided CustomerService.
     *
     * @param customerService the service for handling customer-related operations
     */
    @Autowired
    public HelpRequestController(CustomerService customerService) {
        this.customerService = customerService;
    }

    /**
     * Endpoint for customers to request help from waitstaff.
     * Updates the table status to NEEDS_HELP and returns a confirmation with estimated wait time.
     *
     * @param request a map containing request parameters:
     *                - tableNumber: the table number requesting help (required)
     *                - requestType: the type of assistance needed (defaults to "Assistance" if not provided)
     * @return ResponseEntity containing a map with:
     *         - success: boolean indicating if the request was successful
     *         - message: descriptive response message
     *         - estimatedWaitTime: estimated time until staff arrival
     *         - tableStatus: updated status of the table
     * @throws Exception if the help request cannot be processed
     */
    @PostMapping
    public ResponseEntity<Map<String, Object>> submitHelpRequest(@RequestBody Map<String, Object> request) {
        try {
            // Extract data from request
            System.out.println("Received help request: " + request);
            
            Integer tableNumber = (Integer) request.get("tableNumber");
            String requestType = (String) request.getOrDefault("requestType", "Assistance");
            
            System.out.println("Help request received from table " + tableNumber + ": " + requestType);
            
            // Update table status to NEEDS_HELP
            RestaurantTable table = customerService.callWaiter(tableNumber);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Help request submitted successfully");
            response.put("estimatedWaitTime", "2-5 minutes");
            response.put("tableStatus", table.getStatus().toString());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.err.println("Error processing help request: " + e.getMessage());
            e.printStackTrace();
            
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Failed to process help request: " + e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
}