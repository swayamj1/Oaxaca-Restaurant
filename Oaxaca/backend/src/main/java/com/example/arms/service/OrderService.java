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

/**
 * Service class for managing {@link Order} entities.
 * Provides methods to create, retrieve, update, and delete orders.
 */
@Service
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final MenuRepository menuRepository;
    private final WebSocketService webSocketService;
    
    /**
     * Constructor for {@link OrderService}.
     * @param orderRepository repository for managing orders
     * @param menuRepository repository for managing menu items
     * @param webSocketService service for broadcasting order updates
     */
    @Autowired
    public OrderService(OrderRepository orderRepository, MenuRepository menuRepository, WebSocketService webSocketService) {
        this.orderRepository = orderRepository;
        this.menuRepository = menuRepository;
        this.webSocketService = webSocketService;
    }
    
    /**
     * Retrieves all orders.
     * @return a list of all orders
     */
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    /**
     * Retrieves an order by its ID.
     * @param id the ID of the order
     * @return an {@link Optional} containing the order if found, otherwise empty
     */
    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }
    
    /**
     * Retrieves orders for a specific table.
     * @param tableNumber the table number
     * @return a list of orders associated with the given table, sorted by creation time in descending order
     */
    public List<Order> getOrdersByTable(Integer tableNumber) {
        return orderRepository.findByTableNumberOrderByCreatedAtDesc(tableNumber);
    }
    
    /**
     * Retrieves the most recent order for a specific table.
     * @param tableNumber the table number
     * @return an {@link Optional} containing the most recent order if found
     */
    public Optional<Order> getRecentOrderForTable(Integer tableNumber) {
        Order order = orderRepository.findFirstByTableNumberOrderByCreatedAtDesc(tableNumber);
        return Optional.ofNullable(order);
    }
    
    /**
     * Creates a new order.
     * @param order the order to be created
     * @return the saved order
     */
    @Transactional
    public Order createOrder(Order order) {

        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());


        order.calculateTotalPrice();

        Order savedOrder = orderRepository.save(order);

        webSocketService.broadcastOrderUpdate(savedOrder);
        webSocketService.broadcastOrderUpdate(getAllOrders());
        
        return savedOrder;
    }
    
    /**
     * Creates a new order from a list of cart items.
     * @param tableNumber the table number
     * @param cartItems a list of cart items containing menu item details and quantity
     * @param specialInstructions special instructions for the order
     * @return the saved order
     */
    @Transactional
    public Order createOrderFromCart(Integer tableNumber, List<Map<String, Object>> cartItems, String specialInstructions) {
        Order order = new Order(tableNumber);
        order.setSpecialInstructions(specialInstructions);

        for (Map<String, Object> item : cartItems) {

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
            
            Optional<MenuItems> menuItemOpt = menuRepository.findById(menuItemId);
            if (menuItemOpt.isPresent()) {
                MenuItems menuItem = menuItemOpt.get();
                OrderItem orderItem = new OrderItem(menuItem, quantity);
                if (item.containsKey("specialInstructions")) {
                    orderItem.setSpecialInstructions((String) item.get("specialInstructions"));
                }
                order.addItem(orderItem);
            } else {
                System.err.println("Warning: Menu item not found with ID: " + menuItemId);
            }
        }
        return createOrder(order);
    }
    
    /**
     * Updates the status of an order.
     * @param orderId the ID of the order
     * @param status the new status of the order
     * @return the updated order, or null if not found
     */
    @Transactional
    public Order updateOrderStatus(Long orderId, Order.OrderStatus status) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setStatus(status);
            order.setUpdatedAt(LocalDateTime.now());
            Order updatedOrder = orderRepository.save(order);
            webSocketService.broadcastOrderUpdate(updatedOrder);
            webSocketService.broadcastOrderUpdate(getAllOrders());
            return updatedOrder;
        }
        return null;
    }
    
    /**
     * Cancels an order by updating its status to CANCELLED.
     * @param orderId the ID of the order to cancel
     * @return the cancelled order
     */
    @Transactional
    public Order cancelOrder(Long orderId) {
        return updateOrderStatus(orderId, Order.OrderStatus.CANCELLED);
    }
    
    /**
     * Deletes all order history for a specific table.
     * @param tableNumber the table number
     * @return a list of deleted orders
     */
    @Transactional
    public List<Order> flushOrderHistoryForTable(Integer tableNumber) {
        List<Order> tableOrders = getOrdersByTable(tableNumber);
        for (Order order : tableOrders) {
            orderRepository.delete(order);
        }
        webSocketService.broadcastOrderUpdate(getAllOrders());
        return tableOrders;
    }

    /**
     * Retrieves all orders with a specific status.
     * @param orderStatus the status of the orders to retrieve
     * @return a list of orders with the given status
     */
    public List<Order> getOrdersByStatus(Order.OrderStatus orderStatus) {
        return orderRepository.findByStatus(orderStatus);
    }
}