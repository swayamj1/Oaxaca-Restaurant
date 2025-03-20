package com.example.arms.model;

import jakarta.persistence.*;

@Entity
@Table(name = "restaurant_tables")
public class RestaurantTable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true)
    private int tableNumber;
    
    private int seats;
    
    @Enumerated(EnumType.STRING)
    private TableStatus status;
    
    @Column(name = "last_status_change_time")
    private java.time.LocalDateTime lastStatusChangeTime;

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
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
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
        this.lastStatusChangeTime = java.time.LocalDateTime.now();
    }

    public java.time.LocalDateTime getLastStatusChangeTime() {
        return lastStatusChangeTime;
    }

    public void setLastStatusChangeTime(java.time.LocalDateTime lastStatusChangeTime) {
        this.lastStatusChangeTime = lastStatusChangeTime;
    }
} 