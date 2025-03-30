package com.example.arms.service;

import com.example.arms.model.RestaurantTable;
import com.example.arms.model.RestaurantTable.TableStatus;
import com.example.arms.repository.TableRepository;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

/**
 * Service class for managing restaurant tables.
 */
@Service
public class TableService {
    private final TableRepository tableRepository;
    private final WebSocketService webSocketService;

    /**
     * Constructs a TableService with the specified repository and WebSocket service.
     *
     * @param tableRepository the repository for accessing table data
     * @param webSocketService the WebSocket service for broadcasting table updates
     */
    @Autowired
    public TableService(TableRepository tableRepository, WebSocketService webSocketService) {
        this.tableRepository = tableRepository;
        this.webSocketService = webSocketService;
    }

    /**
     * Retrieves all tables.
     *
     * @return a list of all restaurant tables
     */
    public List<RestaurantTable> getAllTables() {
        return tableRepository.findAll();
    }

    /**
     * Retrieves a table by its table number.
     *
     * @param tableNumber the table number to search for
     * @return the restaurant table with the specified number
     * @throws RuntimeException if the table is not found
     */
    public RestaurantTable getTableByNumber(int tableNumber) {
        return tableRepository.findByTableNumber(tableNumber)
            .orElseThrow(() -> new RuntimeException("Table not found"));
    }

    /**
     * Saves or updates a table in the repository.
     *
     * @param table the table entity to save
     * @return the saved restaurant table
     */
    public RestaurantTable save(RestaurantTable table) {
        validateTableStatus(table);
        
        // Check if status is changing and set lastStatusChangeTime if needed
        RestaurantTable existingTable = tableRepository.findByTableNumber(table.getTableNumber())
            .orElse(null);
            
        if (existingTable != null && existingTable.getStatus() != table.getStatus()) {
            // Status is changing, ensure lastStatusChangeTime is updated
            table.setLastStatusChangeTime(java.time.LocalDateTime.now());
        } else if (table.getLastStatusChangeTime() == null) {
            // New table or first status change
            table.setLastStatusChangeTime(java.time.LocalDateTime.now());
        }
        
        table = tableRepository.save(table);
        notifyTableUpdate(table);
        return table;
    }

    /**
     * Creates a new table with a specified number and seats.
     *
     * @param tableNumber the table number
     * @param seats the number of seats
     * @return the newly created restaurant table
     */
    public RestaurantTable createTable(int tableNumber, int seats) {
        RestaurantTable table = new RestaurantTable(tableNumber, seats);
        return save(table);
    }

    /**
     * Validates a table's status change based on business rules.
     *
     * @param table the table to validate
     * @throws RuntimeException if the status transition is invalid
     */
    private void validateTableStatus(RestaurantTable table) {
        TableStatus newStatus = table.getStatus();
        RestaurantTable currentTable = tableRepository.findByTableNumber(table.getTableNumber())
            .orElseThrow(() -> new RuntimeException("Table not found"));
        TableStatus currentStatus = currentTable.getStatus();

        if (currentStatus == newStatus) {
            return; // No change in status
        }

        switch (currentStatus) {
            case FREE -> {
                if (newStatus != TableStatus.OCCUPIED) {
                    throw new RuntimeException("Free table can only be occupied");
                }
            }
            case OCCUPIED -> {
                if (newStatus != TableStatus.NEEDS_HELP && newStatus != TableStatus.FREE) {
                    throw new RuntimeException("Occupied table can only request help or be freed");
                }
            }
            case NEEDS_HELP -> {
                if (newStatus != TableStatus.OCCUPIED && newStatus != TableStatus.FREE) {
                    throw new RuntimeException("Table requesting help can only be resolved or freed");
                }
            }
        }
    }

    /**
     * Notifies clients of a table update via WebSocket.
     *
     * @param table the table that was updated
     */
    private void notifyTableUpdate(RestaurantTable table) {
        // Broadcast specific table update
        webSocketService.broadcastTableUpdate(table);
        
        // Also broadcast the full tables list update
        List<RestaurantTable> allTables = getAllTables();
        webSocketService.broadcastTableUpdate(allTables);
    }
}
