package com.example.arms.service;

import com.example.arms.model.Order;
import com.example.arms.model.RestaurantTable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WebSocketService {
    
    private final SimpMessagingTemplate messagingTemplate;
    
    @Autowired
    public WebSocketService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }
    
    /**
     * Broadcast table updates to all connected clients
     */
    public void broadcastTableUpdate(List<RestaurantTable> tables) {
        messagingTemplate.convertAndSend("/topic/tables", tables);
    }
    
    /**
     * Broadcast order updates to all connected clients
     */
    public void broadcastOrderUpdate(List<Order> orders) {
        messagingTemplate.convertAndSend("/topic/orders", orders);
    }
    
    /**
     * Broadcast a specific order update
     */
    public void broadcastOrderUpdate(Order order) {
        messagingTemplate.convertAndSend("/topic/orders/" + order.getOrderId(), order);
    }
    
    /**
     * Broadcast a specific table update
     */
    public void broadcastTableUpdate(RestaurantTable table) {
        messagingTemplate.convertAndSend("/topic/tables/" + table.getTableNumber(), table);
    }
} 