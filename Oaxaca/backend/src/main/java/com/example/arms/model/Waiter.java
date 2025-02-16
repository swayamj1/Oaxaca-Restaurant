package com.example.arms.model;

import jakarta.persistence.*;
import java.util.List;
import java.util.ArrayList;

@Entity
@Table(name = "waiters")
public class Waiter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long waiterID;
    
    private String name;
    
    @ElementCollection
    @CollectionTable(name = "waiter_assigned_tables", 
                    joinColumns = @JoinColumn(name = "waiter_id"))
    @Column(name = "table_number")
    private List<String> assignedTables;

    public Waiter() {
        this.assignedTables = new ArrayList<>();
    }

    public Waiter(String name) {
        this.name = name;
        this.assignedTables = new ArrayList<>();
    }

    // Methods from UML
    public void confirmOrder(String orderId) {
        // Implementation for order confirmation
    }

    public void cancelOrder(String orderId) {
        // Implementation for order cancellation
    }

    public void trackOrder(String orderId) {
        // Implementation for order tracking
    }

    public void notifyCustomerService(String tableId) {
        // Implementation for customer service notification
    }

    public void respondToCall(RestaurantTable table) {
        // Check if the table is assigned to this waiter
        if (!assignedTables.contains(String.valueOf(table.getTableNumber()))) {
            throw new RuntimeException("Table is not assigned to this waiter");
        }
        
        // Check if the table needs help
        if (table.getStatus() != RestaurantTable.TableStatus.NEEDS_HELP) {
            throw new RuntimeException("Table is not requesting help");
        }
        
        // Resolve the help request
        table.resolveHelp();
    }

    public void freeTable(RestaurantTable table) {
        // Check if the table is assigned to this waiter
        if (!assignedTables.contains(String.valueOf(table.getTableNumber()))) {
            throw new RuntimeException("Table is not assigned to this waiter");
        }
        
        // Check if the table can be freed
        if (table.getStatus() == RestaurantTable.TableStatus.FREE) {
            throw new RuntimeException("Table is already free");
        }
        
        // Free the table
        table.freeTable();
    }

    public void updateMenu() {
        // Implementation for menu updates
    }

    // Getters and Setters
    public Long getWaiterID() {
        return waiterID;
    }

    public void setWaiterID(Long waiterID) {
        this.waiterID = waiterID;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public List<String> getAssignedTables() {
        return assignedTables;
    }

    public void setAssignedTables(List<String> assignedTables) {
        this.assignedTables = assignedTables;
    }

    public void addAssignedTable(String tableId) {
        this.assignedTables.add(tableId);
    }

    public void removeAssignedTable(String tableId) {
        this.assignedTables.remove(tableId);
    }
} 