package com.example.arms.repository;

import com.example.arms.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    /**
     * Find all orders for a specific table.
     * 
     * @param tableNumber The table number
     * @return List of orders for the table
     */
    List<Order> findByTableNumberOrderByCreatedAtDesc(Integer tableNumber);
    
    /**
     * Find the most recent order for a specific table.
     * 
     * @param tableNumber The table number
     * @return The most recent order
     */
    Order findFirstByTableNumberOrderByCreatedAtDesc(Integer tableNumber);

    /**
     * Find orders by status.
     * 
     * @param orderStatus The status of the order ('Pending', 'Confirmed', 'In Progress', 'Ready', 'Delivered', 'Cancelled')
     * @return List of orders.
     */
    List<Order> findByStatus(Order.OrderStatus orderStatus);
} 