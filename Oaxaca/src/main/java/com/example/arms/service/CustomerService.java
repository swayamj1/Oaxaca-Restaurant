package com.example.arms.service;

import com.example.arms.model.Customer;
import com.example.arms.model.RestaurantTable;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

@Service
public class CustomerService {
    
    @Autowired
    private TableService tableService;
    
    // In a real application, this would be tied to authentication
    // For now, we'll create a temporary customer for demonstration
    public Customer getCurrentCustomer() {
        return new Customer("Guest Customer", "N/A");
    }
    
    public RestaurantTable occupyTable(int tableNumber) {
        Customer customer = getCurrentCustomer();
        RestaurantTable table = tableService.getTableByNumber(tableNumber);
        customer.occupyTable(table);
        return tableService.save(table);
    }
    
    public RestaurantTable callWaiter(int tableNumber) {
        Customer customer = getCurrentCustomer();
        RestaurantTable table = tableService.getTableByNumber(tableNumber);
        customer.callWaiter(table);
        return tableService.save(table);
    }
} 