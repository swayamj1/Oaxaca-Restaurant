package com.example.arms.service;

import com.example.arms.model.RestaurantTable;
import com.example.arms.model.RestaurantTable.TableStatus;
import com.example.arms.repository.TableRepository;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

@Service
public class TableService {
    private final TableRepository tableRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @Autowired
    public TableService(TableRepository tableRepository, SimpMessagingTemplate messagingTemplate) {
        this.tableRepository = tableRepository;
        this.messagingTemplate = messagingTemplate;
    }

    public List<RestaurantTable> getAllTables() {
        return tableRepository.findAll();
    }

    public RestaurantTable getTableByNumber(int tableNumber) {
        return tableRepository.findByTableNumber(tableNumber)
            .orElseThrow(() -> new RuntimeException("Table not found"));
    }

    public RestaurantTable save(RestaurantTable table) {
        validateTableStatus(table);
        table = tableRepository.save(table);
        notifyTableUpdate();
        return table;
    }

    public RestaurantTable createTable(int tableNumber, int seats) {
        RestaurantTable table = new RestaurantTable(tableNumber, seats);
        return save(table);
    }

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

    private void notifyTableUpdate() {
        messagingTemplate.convertAndSend("/topic/tables", getAllTables());
    }
} 
