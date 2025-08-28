package com.example.food_management_backend.repo;

import com.example.food_management_backend.models.FoodItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {

}
