package com.example.arms.repository;

import com.example.arms.model.RestaurantTable;
import com.example.arms.model.RestaurantTable.TableStatus;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TableRepository extends MongoRepository<RestaurantTable, String> {
    List<RestaurantTable> findByStatus(TableStatus status);
    Optional<RestaurantTable> findByTableNumber(int tableNumber);
} 