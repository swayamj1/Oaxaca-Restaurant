package com.example.arms.model;
import jakarta.persistence.*;
import java.util.List;
import java.util.ArrayList;

/**
 * Represents a waiter in a restaurant management system.
 * 
 * This class tracks a waiter's information, including their unique ID, name,
 * and the tables they are responsible for serving.
 */
@Entity
@Table(name = "waiters")
public class Waiter {
    /**
     * Unique identifier for the waiter in the database.
     * Automatically generated using identity strategy.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long waiterID;

    /**
     * Name of the waiter.
     */
    private String name;

    /**
     * List of table numbers assigned to this waiter.
     * Stored in a separate join table to support many-to-many relationship.
     */
    @ElementCollection
    @CollectionTable(name = "waiter_assigned_tables",
    joinColumns = @JoinColumn(name = "waiter_id"))
    @Column(name = "table_number")
    private List<String> assignedTables;

    /**
     * Default constructor that initializes an empty list of assigned tables.
     */
    public Waiter() {
        this.assignedTables = new ArrayList<>();
    }

    /**
     * Constructs a waiter with a given name.
     * Initializes an empty list of assigned tables.
     *
     * @param name The name of the waiter
     */
    public Waiter(String name) {
        this.name = name;
        this.assignedTables = new ArrayList<>();
    }

    /**
     * Confirms an order in the restaurant system.
     * 
     * @param orderId Unique identifier of the order to confirm
     */
    public void confirmOrder(String orderId) {
        // Implementation for order confirmation
    }

    /**
     * Cancels an existing order in the restaurant system.
     * 
     * @param orderId Unique identifier of the order to cancel
     */
    public void cancelOrder(String orderId) {
        // Implementation for order cancellation
    }

    /**
     * Tracks the status of an existing order.
     * 
     * @param orderId Unique identifier of the order to track
     */
    public void trackOrder(String orderId) {
        // Implementation for order tracking
    }

    /**
     * Notifies customer service about a specific table.
     * 
     * @param tableId Identifier of the table requiring service
     */
    public void notifyCustomerService(String tableId) {
        // Implementation for customer service notification
    }

    /**
     * Responds to a help request from a specific table.
     * 
     * Checks if the table is assigned to this waiter and currently needs help.
     * Resolves the help request if conditions are met.
     *
     * @param table The restaurant table requesting help
     * @throws RuntimeException if the table is not assigned to this waiter
     *         or is not in a 'NEEDS_HELP' status
     */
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

    /**
     * Frees up a table that was previously occupied.
     * 
     * Checks if the table is assigned to this waiter and can be freed.
     *
     * @param table The restaurant table to be freed
     * @throws RuntimeException if the table is not assigned to this waiter
     *         or is already in a 'FREE' status
     */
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

    /**
     * Updates the restaurant menu.
     * 
     * Placeholder method for menu update functionality.
     */
    public void updateMenu() {
        // Implementation for menu updates
    }

    // Getters and Setters

    /**
     * Gets the unique waiter ID.
     *
     * @return The waiter's database ID
     */
    public Long getWaiterID() {
        return waiterID;
    }

    /**
     * Sets the unique waiter ID.
     *
     * @param waiterID The database ID to set
     */
    public void setWaiterID(Long waiterID) {
        this.waiterID = waiterID;
    }

    /**
     * Gets the waiter's name.
     *
     * @return The name of the waiter
     */
    public String getName() {
        return name;
    }

    /**
     * Sets the waiter's name.
     *
     * @param name The name to set for the waiter
     */
    public void setName(String name) {
        this.name = name;
    }

    /**
     * Gets the list of tables assigned to this waiter.
     *
     * @return List of table numbers assigned to the waiter
     */
    public List<String> getAssignedTables() {
        return assignedTables;
    }

    /**
     * Sets the list of tables assigned to this waiter.
     *
     * @param assignedTables List of table numbers to assign
     */
    public void setAssignedTables(List<String> assignedTables) {
        this.assignedTables = assignedTables;
    }

    /**
     * Adds a table to the waiter's assigned tables.
     *
     * @param tableId Table number to add to assigned tables
     */
    public void addAssignedTable(String tableId) {
        this.assignedTables.add(tableId);
    }

    /**
     * Removes a table from the waiter's assigned tables.
     *
     * @param tableId Table number to remove from assigned tables
     */
    public void removeAssignedTable(String tableId) {
        this.assignedTables.remove(tableId);
    }
}