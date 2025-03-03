package com.example.arms.service;

import com.example.arms.model.MenuItems;
import com.example.arms.model.Order;
import com.example.arms.model.OrderItem;
import com.example.arms.repository.MenuRepository;
import com.example.arms.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final MenuRepository menuRepository;
    private final WebSocketService webSocketService;
    
    @Autowired
    public OrderService(OrderRepository orderRepository, MenuRepository menuRepository, WebSocketService webSocketService) {
        this.orderRepository = orderRepository;
        this.menuRepository = menuRepository;
        this.webSocketService = webSocketService;
    }
    
    /**
     * Get all orders
     */
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    /**
     * Get order by ID
     */
    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }
    
    /**
     * Get orders for a specific table
     */
    public List<Order> getOrdersByTable(Integer tableNumber) {
        return orderRepository.findByTableNumberOrderByCreatedAtDesc(tableNumber);
    }
    
    /**
     * Get the most recent order for a table
     */
    public Optional<Order> getRecentOrderForTable(Integer tableNumber) {
        Order order = orderRepository.findFirstByTableNumberOrderByCreatedAtDesc(tableNumber);
        return Optional.ofNullable(order);
    }
    
    /**
     * Create a new order
     */
    @Transactional
    public Order createOrder(Order order) {
        // Set timestamps
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());
        
        // Calculate total price
        order.calculateTotalPrice();
        
        Order savedOrder = orderRepository.save(order);
        
        // Broadcast order update
        webSocketService.broadcastOrderUpdate(savedOrder);
        webSocketService.broadcastOrderUpdate(getAllOrders());
        
        return savedOrder;
    }
    
    /**
     * Create a new order from cart items
     */
    @Transactional
    public Order createOrderFromCart(Integer tableNumber, List<Map<String, Object>> cartItems, String specialInstructions) {
        Order order = new Order(tableNumber);
        order.setSpecialInstructions(specialInstructions);
        
        // Process each cart item
        for (Map<String, Object> item : cartItems) {
            // Try to get the ID from either 'id' or 'itemId' field
            Object idObj = item.get("id");
            if (idObj == null) {
                idObj = item.get("itemId");
            }
            
            if (idObj == null) {
                System.err.println("Warning: Item without ID found in cart: " + item);
                continue;
            }
            
            Long menuItemId = Long.valueOf(idObj.toString());
            Integer quantity = (Integer) item.get("quantity");
            
            System.out.println("Processing order item: ID=" + menuItemId + ", quantity=" + quantity);
            
            // Find the menu item
            Optional<MenuItems> menuItemOpt = menuRepository.findById(menuItemId);
            if (menuItemOpt.isPresent()) {
                MenuItems menuItem = menuItemOpt.get();
                OrderItem orderItem = new OrderItem(menuItem, quantity);
                
                // Add special instructions if present
                if (item.containsKey("specialInstructions")) {
                    orderItem.setSpecialInstructions((String) item.get("specialInstructions"));
                }
                
                order.addItem(orderItem);
            } else {
                System.err.println("Warning: Menu item not found with ID: " + menuItemId);
            }
        }
        
        // Save the order
        return createOrder(order);
    }
    
    /**
     * Update order status
     */
    @Transactional
    public Order updateOrderStatus(Long orderId, Order.OrderStatus status) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setStatus(status);
            order.setUpdatedAt(LocalDateTime.now());
            Order updatedOrder = orderRepository.save(order);
            
            // Broadcast order update
            webSocketService.broadcastOrderUpdate(updatedOrder);
            webSocketService.broadcastOrderUpdate(getAllOrders());
            
            return updatedOrder;
        }
        return null;
    }
    
    /**
     * Cancel an order
     */
    @Transactional
    public Order cancelOrder(Long orderId) {
        return updateOrderStatus(orderId, Order.OrderStatus.CANCELLED);
    }
    
    /**
     * Flush order history for a specific table
     * This deletes all orders for the table from the database
     */
    @Transactional
    public List<Order> flushOrderHistoryForTable(Integer tableNumber) {
        List<Order> tableOrders = getOrdersByTable(tableNumber);
        
        System.out.println("Flushing " + tableOrders.size() + " orders for table " + tableNumber);
        
        // Delete all orders for this table
        for (Order order : tableOrders) {
            orderRepository.delete(order);
        }
        
        // Broadcast order updates
        webSocketService.broadcastOrderUpdate(getAllOrders());
        
        return tableOrders;
    }

    /**
     * Get all orders with a specific status
     */
    public List<Order> getOrdersByStatus(Order.OrderStatus orderStatus) {
        return orderRepository.findByStatus(orderStatus);
    }

} 