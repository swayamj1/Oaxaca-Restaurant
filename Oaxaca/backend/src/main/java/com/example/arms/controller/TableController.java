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

@RestController
@RequestMapping("/api/tables")
@CrossOrigin(origins = "*")
public class TableController {
    
    private final TableService tableService;
    private final CustomerService customerService;
    private final WaiterService waiterService;

    @Autowired
    public TableController(TableService tableService, CustomerService customerService, WaiterService waiterService) {
        this.tableService = tableService;
        this.customerService = customerService;
        this.waiterService = waiterService;
    }

    @GetMapping
    public ResponseEntity<List<RestaurantTable>> getAllTables() {
        return ResponseEntity.ok(tableService.getAllTables());
    }

    @GetMapping("/{tableNumber}")
    public ResponseEntity<RestaurantTable> getTableByNumber(@PathVariable int tableNumber) {
        return ResponseEntity.ok(tableService.getTableByNumber(tableNumber));
    }

    @PostMapping
    public ResponseEntity<RestaurantTable> createTable(
            @RequestParam int tableNumber,
            @RequestParam int seats) {
        return ResponseEntity.ok(tableService.createTable(tableNumber, seats));
    }

    // Customer endpoints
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

    @GetMapping("/available")
    public ResponseEntity<List<RestaurantTable>> getAvailableTables() {
        // This endpoint returns only tables that are free
        List<RestaurantTable> allTables = tableService.getAllTables();
        List<RestaurantTable> availableTables = allTables.stream()
            .filter(table -> table.getStatus() == RestaurantTable.TableStatus.FREE)
            .toList();
        return ResponseEntity.ok(availableTables);
    }

    @PostMapping("/{tableNumber}/help")
    public ResponseEntity<RestaurantTable> requestHelp(@PathVariable int tableNumber) {
        return ResponseEntity.ok(customerService.callWaiter(tableNumber));
    }

    // Waiter endpoints
    @PostMapping("/{tableNumber}/resolve")
    public ResponseEntity<RestaurantTable> resolveHelp(@PathVariable int tableNumber) {
        return ResponseEntity.ok(waiterService.resolveHelp(tableNumber));
    }

    @PostMapping("/{tableNumber}/free")
    public ResponseEntity<RestaurantTable> freeTable(@PathVariable int tableNumber) {
        return ResponseEntity.ok(waiterService.freeTable(tableNumber));
    }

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
