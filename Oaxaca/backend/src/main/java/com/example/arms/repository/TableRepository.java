package com.example.arms.repository;

import com.example.arms.model.RestaurantTable;
import com.example.arms.model.RestaurantTable.TableStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

/**
 * Repository interface for managing {@link RestaurantTable} entities.
 * Provides methods to perform CRUD operations and custom queries on restaurant tables.
 */
@Repository
public interface TableRepository extends JpaRepository<RestaurantTable, Long> {
    
    /**
     * Finds restaurant tables by their status.
     * @param status the status of the table (e.g., AVAILABLE, OCCUPIED, RESERVED)
     * @return a list of tables matching the specified status
     */
    List<RestaurantTable> findByStatus(TableStatus status);

    /**
     * Finds a restaurant table by its table number.
     * @param tableNumber the unique table number
     * @return {@link Optional} containing the restaurant table if found, otherwise empty
     */
    Optional<RestaurantTable> findByTableNumber(int tableNumber);
}
