package com.example.arms.service;

import com.example.arms.model.Waiter;
import com.example.arms.model.RestaurantTable;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

@Service
public class WaiterService {
    
    @Autowired
    private TableService tableService;
    
    // In a real application, this would be tied to authentication
    // For now, we'll create a temporary waiter for demonstration
    public Waiter getCurrentWaiter() {
        Waiter waiter = new Waiter("Staff Waiter");
        // Assign all tables to this waiter for demonstration
        for (int i = 1; i <= 10; i++) {
            waiter.addAssignedTable(String.valueOf(i));
        }
        return waiter;
    }
    
    public RestaurantTable resolveHelp(int tableNumber) {
        Waiter waiter = getCurrentWaiter();
        RestaurantTable table = tableService.getTableByNumber(tableNumber);
        waiter.respondToCall(table);
        return tableService.save(table);
    }
    
    public RestaurantTable freeTable(int tableNumber) {
        Waiter waiter = getCurrentWaiter();
        RestaurantTable table = tableService.getTableByNumber(tableNumber);
        waiter.freeTable(table);
        return tableService.save(table);
    }
} 