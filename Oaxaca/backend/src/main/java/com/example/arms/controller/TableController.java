package com.example.arms.controller;

import com.example.arms.model.RestaurantTable;
import com.example.arms.service.TableService;
import com.example.arms.service.CustomerService;
import com.example.arms.service.WaiterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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
    public ResponseEntity<RestaurantTable> occupyTable(@PathVariable int tableNumber) {
        return ResponseEntity.ok(customerService.occupyTable(tableNumber));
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
} 
