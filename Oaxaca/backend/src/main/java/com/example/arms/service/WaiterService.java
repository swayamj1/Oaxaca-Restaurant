package com.example.arms.service;

import com.example.arms.dto.OrderItemRequest;
import com.example.arms.model.MenuItems;
import com.example.arms.model.Order;
import com.example.arms.model.OrderItem;
import com.example.arms.model.Waiter;
import com.example.arms.model.RestaurantTable;
import com.example.arms.repository.MenuRepository;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class WaiterService {
    
    @Autowired
    private TableService tableService;
    
    @Autowired
    private OrderService orderService;
    
    @Autowired
    private MenuRepository menuRepository;
    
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
    
    /**
     * Add an item to an existing order
     * 
     * @param orderId The ID of the order to add the item to
     * @param orderItemRequest The request containing the item ID and quantity
     * @return The updated order
     */
    @Transactional
    public Order addItemToOrder(Long orderId, OrderItemRequest orderItemRequest) {
        // Get the order
        Optional<Order> orderOpt = orderService.getOrderById(orderId);
        if (orderOpt.isEmpty()) {
            throw new RuntimeException("Order not found with ID: " + orderId);
        }
        
        Order order = orderOpt.get();
        
        // Get the menu item
        Optional<MenuItems> menuItemOpt = menuRepository.findById(orderItemRequest.getItemId());
        if (menuItemOpt.isEmpty()) {
            throw new RuntimeException("Menu item not found with ID: " + orderItemRequest.getItemId());
        }
        
        MenuItems menuItem = menuItemOpt.get();
        
        // Create a new order item
        OrderItem orderItem = new OrderItem(menuItem, orderItemRequest.getQuantity());
        
        // Add the item to the order
        order.addItem(orderItem);
        
        // Save and return the updated order
        return orderService.createOrder(order);
    }
} 
