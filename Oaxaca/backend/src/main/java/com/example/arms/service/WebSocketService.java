package com.example.arms.service;

import com.example.arms.model.Order;
import com.example.arms.model.RestaurantTable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service for handling WebSocket communication.
 * Broadcasts updates to connected clients regarding tables and orders.
 */
@Service
public class WebSocketService {
    
    private final SimpMessagingTemplate messagingTemplate;
    
    /**
     * Constructs a WebSocketService with the given messaging template.
     * 
     * @param messagingTemplate the messaging template used for WebSocket communication
     */
    @Autowired
    public WebSocketService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }
    
    /**
     * Broadcasts an update containing the list of all restaurant tables.
     * 
     * @param tables the list of restaurant tables to be sent to connected clients
     */
    public void broadcastTableUpdate(List<RestaurantTable> tables) {
        messagingTemplate.convertAndSend("/topic/tables", tables);
    }
    
    /**
     * Broadcasts an update containing the list of all orders.
     * 
     * @param orders the list of orders to be sent to connected clients
     */
    public void broadcastOrderUpdate(List<Order> orders) {
        messagingTemplate.convertAndSend("/topic/orders", orders);
    }
    
    /**
     * Broadcasts an update for a single order.
     * 
     * @param order the order to be sent to connected clients
     */
    public void broadcastOrderUpdate(Order order) {
        messagingTemplate.convertAndSend("/topic/orders/" + order.getOrderId(), order);
    }
    
    /**
     * Broadcasts an update for a single restaurant table.
     * 
     * @param table the restaurant table to be sent to connected clients
     */
    public void broadcastTableUpdate(RestaurantTable table) {
        messagingTemplate.convertAndSend("/topic/tables/" + table.getTableNumber(), table);
    }
}
