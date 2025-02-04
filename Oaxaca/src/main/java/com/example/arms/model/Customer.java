package com.example.arms.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "customers")
public class Customer {
    @Id
    private String customerID;
    private String name;
    private String contact;
    private String preferences;

    public Customer() {}

    public Customer(String name, String contact) {
        this.name = name;
        this.contact = contact;
    }

    // Methods from UML
    public void viewMenu() {
        // Implementation for viewing menu
    }

    public void placeOrder(String tableId) {
        // Implementation for placing order
    }

    public void makePayment(String orderId) {
        // Implementation for making payment
    }

    public void occupyTable(RestaurantTable table) {
        if (table.getStatus() != RestaurantTable.TableStatus.FREE) {
            throw new RuntimeException("Table is not available");
        }
        table.occupyTable();
    }

    public void callWaiter(RestaurantTable table) {
        if (table.getStatus() != RestaurantTable.TableStatus.OCCUPIED) {
            throw new RuntimeException("Table must be occupied to call waiter");
        }
        table.requestHelp();
    }

    // Getters and Setters
    public String getCustomerID() {
        return customerID;
    }

    public void setCustomerID(String customerID) {
        this.customerID = customerID;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getContact() {
        return contact;
    }

    public void setContact(String contact) {
        this.contact = contact;
    }

    public String getPreferences() {
        return preferences;
    }

    public void setPreferences(String preferences) {
        this.preferences = preferences;
    }
} 