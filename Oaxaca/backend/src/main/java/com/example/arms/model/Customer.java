package com.example.arms.model;

import jakarta.persistence.*;

/**
 * Represents a customer in the restaurant management system.
 */
@Entity
@Table(name = "customers")
public class Customer {

    /**
     * The unique identifier for the customer.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long customerID;
    
    /**
     * The name of the customer.
     */
    private String name;
    
    /**
     * The contact details of the customer.
     */
    private String contact;
    
    /**
     * The preferences of the customer, such as dietary restrictions.
     */
    private String preferences;

    /**
     * Default constructor.
     */
    public Customer() {}

    /**
     * Constructs a new Customer with a name and contact information.
     * @param name the name of the customer.
     * @param contact the contact details of the customer.
     */
    public Customer(String name, String contact) {
        this.name = name;
        this.contact = contact;
    }

    /**
     * Displays the restaurant menu to the customer.
     */
    public void viewMenu() {
        // Implementation for viewing menu
    }

    /**
     * Places an order for a specific table.
     * @param tableId the ID of the table where the order is placed.
     */
    public void placeOrder(String tableId) {
        // Implementation for placing order
    }

    /**
     * Processes the payment for a given order.
     * @param orderId the ID of the order to be paid.
     */
    public void makePayment(String orderId) {
        // Implementation for making payment
    }

    /**
     * Occupies a table if it is available.
     * @param table the table to be occupied.
     * @throws RuntimeException if the table is not available.
     */
    public void occupyTable(RestaurantTable table) {
        if (table.getStatus() != RestaurantTable.TableStatus.FREE) {
            throw new RuntimeException("Table is not available");
        }
        table.occupyTable();
    }

    /**
     * Calls a waiter for assistance at the occupied table.
     * @param table the table where the waiter is being called.
     * @throws RuntimeException if the table is not occupied.
     */
    public void callWaiter(RestaurantTable table) {
        if (table.getStatus() != RestaurantTable.TableStatus.OCCUPIED) {
            throw new RuntimeException("Table must be occupied to call waiter");
        }
        table.requestHelp();
    }

    /**
     * Gets the customer ID.
     * @return the unique identifier of the customer.
     */
    public Long getCustomerID() {
        return customerID;
    }

    /**
     * Sets the customer ID.
     * @param customerID the new ID for the customer.
     */
    public void setCustomerID(Long customerID) {
        this.customerID = customerID;
    }

    /**
     * Gets the name of the customer.
     * @return the name of the customer.
     */
    public String getName() {
        return name;
    }

    /**
     * Sets the name of the customer.
     * @param name the new name of the customer.
     */
    public void setName(String name) {
        this.name = name;
    }

    /**
     * Gets the contact details of the customer.
     * @return the contact information of the customer.
     */
    public String getContact() {
        return contact;
    }

    /**
     * Sets the contact details of the customer.
     * @param contact the new contact details.
     */
    public void setContact(String contact) {
        this.contact = contact;
    }

    /**
     * Gets the preferences of the customer.
     * @return the preferences of the customer.
     */
    public String getPreferences() {
        return preferences;
    }

    /**
     * Sets the preferences of the customer.
     * @param preferences the new preferences of the customer.
     */
    public void setPreferences(String preferences) {
        this.preferences = preferences;
    }
}
