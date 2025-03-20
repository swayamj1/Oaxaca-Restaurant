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
    
    // Send all tables to connected clients
    public void broadcastTableUpdate(List<RestaurantTable> tables) {
        messagingTemplate.convertAndSend("/topic/tables", tables);
    }
    
    // Send all orders to connected clients
    public void broadcastOrderUpdate(List<Order> orders) {
        messagingTemplate.convertAndSend("/topic/orders", orders);
    }
    
    // Send a single order update
    public void broadcastOrderUpdate(Order order) {
        messagingTemplate.convertAndSend("/topic/orders/" + order.getOrderId(), order);
    }
    
    // Send a single table update
    public void broadcastTableUpdate(RestaurantTable table) {
        messagingTemplate.convertAndSend("/topic/tables/" + table.getTableNumber(), table);
    }
} 