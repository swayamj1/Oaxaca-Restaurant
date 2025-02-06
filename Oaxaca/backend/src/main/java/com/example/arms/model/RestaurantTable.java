package com.example.arms.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "restaurant_tables")
public class RestaurantTable {
    @Id
    private String id;
    private int tableNumber;
    private int seats;
    private TableStatus status;

    public enum TableStatus {
        FREE,        // Table is empty
        OCCUPIED,    // Customers are seated
        NEEDS_HELP   // Customers need waiter assistance
    }

    protected RestaurantTable() {}

    public RestaurantTable(int tableNumber, int seats) {
        this.tableNumber = tableNumber;
        this.seats = seats;
        this.status = TableStatus.FREE;
    }

    // Core business methods
    public void occupyTable() {
        this.status = TableStatus.OCCUPIED;
    }

    public void requestHelp() {
        this.status = TableStatus.NEEDS_HELP;
    }

    public void resolveHelp() {
        this.status = TableStatus.OCCUPIED;
    }

    public void freeTable() {
        this.status = TableStatus.FREE;
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public int getTableNumber() {
        return tableNumber;
    }

    public void setTableNumber(int tableNumber) {
        this.tableNumber = tableNumber;
    }

    public int getSeats() {
        return seats;
    }

    public void setSeats(int seats) {
        this.seats = seats;
    }

    public TableStatus getStatus() {
        return status;
    }

    public void setStatus(TableStatus status) {
        this.status = status;
    }
} 