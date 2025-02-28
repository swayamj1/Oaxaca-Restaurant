package com.example.arms.service;

import com.example.arms.model.Waiter;
import com.example.arms.model.RestaurantTable;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

@Service
public class WaiterService {
    
    @Autowired
    private TableService tableService;
    
    @Autowired
    private OrderService orderService;
    
    // TODO: Implement proper authentication - using temporary waiter for now
    public Waiter getCurrentWaiter() {
        Waiter waiter = new Waiter("Staff Waiter");
        // Temporarily assigning all tables to default waiter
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
        
        // Free the table
        waiter.freeTable(table);
        
        // Save the table with updated status
        RestaurantTable updatedTable = tableService.save(table);
        
        // Log that the table has been freed
        System.out.println("Table " + tableNumber + " has been freed. Last status change time: " + 
                          updatedTable.getLastStatusChangeTime());
        
        return updatedTable;
    }
} 