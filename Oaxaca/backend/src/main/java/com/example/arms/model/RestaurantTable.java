package com.example.arms.model;
import jakarta.persistence.*;

/**
 * Represents a restaurant table in the system, tracking its number, capacity, 
 * and current status.
 * 
 * This class is a JPA entity mapped to the 'restaurant_tables' database table.
 */
@Entity
@Table(name = "restaurant_tables")
public class RestaurantTable {
    /**
     * Unique identifier for the restaurant table in the database.
     * Automatically generated using identity strategy.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Unique number identifying the physical table in the restaurant.
     */
    @Column(unique = true)
    private int tableNumber;

    /**
     * Number of seats available at this table.
     */
    private int seats;

    /**
     * Current status of the table, represented by the {@link TableStatus} enum.
     */
    @Enumerated(EnumType.STRING)
    private TableStatus status;

    /**
     * Timestamp of the most recent status change for the table.
     */
    @Column(name = "last_status_change_time")
    private java.time.LocalDateTime lastStatusChangeTime;

    /**
     * Enumeration representing the possible states of a restaurant table.
     */
    public enum TableStatus {
        FREE,     // Table is empty
        OCCUPIED, // Customers are seated
        NEEDS_HELP // Customers need waiter assistance
    }

    /**
     * Default protected constructor for JPA/Hibernate.
     */
    protected RestaurantTable() {}

    /**
     * Constructs a new restaurant table with a specific table number and seat count.
     * Initializes the table status as FREE.
     *
     * @param tableNumber Unique number for the table
     * @param seats Number of seats at the table
     */
    public RestaurantTable(int tableNumber, int seats) {
        this.tableNumber = tableNumber;
        this.seats = seats;
        this.status = TableStatus.FREE;
    }

    // Core business methods

    /**
     * Marks the table as OCCUPIED.
     */
    public void occupyTable() {
        this.status = TableStatus.OCCUPIED;
    }

    /**
     * Marks the table as NEEDS_HELP to indicate customers require assistance.
     */
    public void requestHelp() {
        this.status = TableStatus.NEEDS_HELP;
    }

    /**
     * Resolves the help request and sets the table status back to OCCUPIED.
     */
    public void resolveHelp() {
        this.status = TableStatus.OCCUPIED;
    }

    /**
     * Marks the table as FREE, indicating it is available for new customers.
     */
    public void freeTable() {
        this.status = TableStatus.FREE;
    }

    // Getters and Setters

    /**
     * Gets the unique database identifier for this table.
     *
     * @return The table's database ID
     */
    public Long getId() {
        return id;
    }

    /**
     * Sets the unique database identifier for this table.
     *
     * @param id The database ID to set
     */
    public void setId(Long id) {
        this.id = id;
    }

    /**
     * Gets the table number.
     *
     * @return The table's unique number
     */
    public int getTableNumber() {
        return tableNumber;
    }

    /**
     * Sets the table number.
     *
     * @param tableNumber The unique table number to set
     */
    public void setTableNumber(int tableNumber) {
        this.tableNumber = tableNumber;
    }

    /**
     * Gets the number of seats at this table.
     *
     * @return Number of seats
     */
    public int getSeats() {
        return seats;
    }

    /**
     * Sets the number of seats at this table.
     *
     * @param seats Number of seats to set
     */
    public void setSeats(int seats) {
        this.seats = seats;
    }

    /**
     * Gets the current status of the table.
     *
     * @return Current {@link TableStatus}
     */
    public TableStatus getStatus() {
        return status;
    }

    /**
     * Sets the status of the table and automatically updates the last status change time.
     *
     * @param status New {@link TableStatus} to set
     */
    public void setStatus(TableStatus status) {
        this.status = status;
        this.lastStatusChangeTime = java.time.LocalDateTime.now();
    }

    /**
     * Gets the timestamp of the last status change.
     *
     * @return Timestamp of the most recent status change
     */
    public java.time.LocalDateTime getLastStatusChangeTime() {
        return lastStatusChangeTime;
    }

    /**
     * Sets the timestamp of the last status change.
     *
     * @param lastStatusChangeTime Timestamp to set
     */
    public void setLastStatusChangeTime(java.time.LocalDateTime lastStatusChangeTime) {
        this.lastStatusChangeTime = lastStatusChangeTime;
    }
}