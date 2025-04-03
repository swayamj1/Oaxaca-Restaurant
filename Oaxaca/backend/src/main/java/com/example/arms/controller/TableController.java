package com.example.arms.controller;

import com.example.arms.model.RestaurantTable;
import com.example.arms.service.TableService;
import com.example.arms.service.CustomerService;
import com.example.arms.service.WaiterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for managing restaurant tables.
 * 
 * Provides endpoints for table-related operations including:
 * - Retrieving table information
 * - Creating new tables
 * - Managing table status (occupy, free, request help)
 * - Filtering and grouping tables
 */
@RestController
@RequestMapping("/api/tables")
@CrossOrigin(origins = "*")
public class TableController {
    
    /** Service for handling table-related operations. */
    private final TableService tableService;

    /** Service for customer-specific table interactions. */
    private final CustomerService customerService;

    /** Service for waiter-specific table interactions. */
    private final WaiterService waiterService;

    /**
     * Constructor for dependency injection of required services.
     *
     * @param tableService Service for general table management
     * @param customerService Service for customer table interactions
     * @param waiterService Service for waiter table interactions
     */
    @Autowired
    public TableController(TableService tableService, CustomerService customerService, WaiterService waiterService) {
        this.tableService = tableService;
        this.customerService = customerService;
        this.waiterService = waiterService;
    }

    /**
     * Retrieves all restaurant tables.
     *
     * @return ResponseEntity containing a list of all RestaurantTable objects
     */
    @GetMapping
    public ResponseEntity<List<RestaurantTable>> getAllTables() {
        return ResponseEntity.ok(tableService.getAllTables());
    }

    /**
     * Retrieves a specific table by its table number.
     *
     * @param tableNumber The unique number identifying the table
     * @return ResponseEntity containing the specific RestaurantTable
     */
    @GetMapping("/{tableNumber}")
    public ResponseEntity<RestaurantTable> getTableByNumber(@PathVariable int tableNumber) {
        return ResponseEntity.ok(tableService.getTableByNumber(tableNumber));
    }

    /**
     * Creates a new restaurant table.
     *
     * @param tableNumber The unique number for the new table
     * @param seats Number of seats at the table
     * @return ResponseEntity containing the newly created RestaurantTable
     */
    @PostMapping
    public ResponseEntity<RestaurantTable> createTable(
            @RequestParam int tableNumber,
            @RequestParam int seats) {
        return ResponseEntity.ok(tableService.createTable(tableNumber, seats));
    }

    /**
     * Occupies a table for customers.
     * 
     * Checks if the table is available before occupation.
     * Returns a detailed response indicating success or failure.
     *
     * @param tableNumber The number of the table to occupy
     * @return ResponseEntity with occupation status and details
     */
    @PostMapping("/{tableNumber}/occupy")
    public ResponseEntity<?> occupyTable(@PathVariable int tableNumber) {
        try {
            // Get the table first to check its status
            RestaurantTable table = tableService.getTableByNumber(tableNumber);
            
            // Check if the table is already occupied
            if (table.getStatus() != RestaurantTable.TableStatus.FREE) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", false);
                response.put("message", "Table " + tableNumber + " is already occupied");
                return ResponseEntity.badRequest().body(response);
            }
            
            // If table is free, proceed with occupation
            table = customerService.occupyTable(tableNumber);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Table " + tableNumber + " has been occupied successfully");
            response.put("table", table);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Error occupying table: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    /**
     * Retrieves all available (free) tables.
     *
     * @return ResponseEntity containing a list of free RestaurantTable objects
     */
    @GetMapping("/available")
    public ResponseEntity<List<RestaurantTable>> getAvailableTables() {
        // This endpoint returns only tables that are free
        List<RestaurantTable> allTables = tableService.getAllTables();
        List<RestaurantTable> availableTables = allTables.stream()
            .filter(table -> table.getStatus() == RestaurantTable.TableStatus.FREE)
            .toList();
        return ResponseEntity.ok(availableTables);
    }

    /**
     * Requests help for a specific table.
     *
     * @param tableNumber The number of the table requesting help
     * @return ResponseEntity containing the updated RestaurantTable
     */
    @PostMapping("/{tableNumber}/help")
    public ResponseEntity<RestaurantTable> requestHelp(@PathVariable int tableNumber) {
        return ResponseEntity.ok(customerService.callWaiter(tableNumber));
    }

    /**
     * Resolves a help request for a specific table.
     *
     * @param tableNumber The number of the table with a help request
     * @return ResponseEntity containing the updated RestaurantTable
     */
    @PostMapping("/{tableNumber}/resolve")
    public ResponseEntity<RestaurantTable> resolveHelp(@PathVariable int tableNumber) {
        return ResponseEntity.ok(waiterService.resolveHelp(tableNumber));
    }

    /**
     * Marks a table as free after it has been occupied.
     *
     * @param tableNumber The number of the table to be freed
     * @return ResponseEntity containing the updated RestaurantTable
     */
    @PostMapping("/{tableNumber}/free")
    public ResponseEntity<RestaurantTable> freeTable(@PathVariable int tableNumber) {
        return ResponseEntity.ok(waiterService.freeTable(tableNumber));
    }

    /**
     * Retrieves tables grouped by their current status.
     *
     * @return ResponseEntity containing a map of tables categorized by status
     */
    @GetMapping("/status")
    public ResponseEntity<Map<String, List<RestaurantTable>>> getTablesByStatus() {
        // This endpoint groups tables by their status
        List<RestaurantTable> allTables = tableService.getAllTables();
        
        Map<String, List<RestaurantTable>> tablesByStatus = new HashMap<>();
        tablesByStatus.put("FREE", allTables.stream()
            .filter(table -> table.getStatus() == RestaurantTable.TableStatus.FREE)
            .toList());
        tablesByStatus.put("OCCUPIED", allTables.stream()
            .filter(table -> table.getStatus() == RestaurantTable.TableStatus.OCCUPIED)
            .toList());
        tablesByStatus.put("NEEDS_HELP", allTables.stream()
            .filter(table -> table.getStatus() == RestaurantTable.TableStatus.NEEDS_HELP)
            .toList());
            
        return ResponseEntity.ok(tablesByStatus);
    }
}