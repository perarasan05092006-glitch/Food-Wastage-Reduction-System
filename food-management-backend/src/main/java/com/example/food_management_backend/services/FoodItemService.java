package com.example.food_management_backend.services;

import com.example.food_management_backend.models.FoodItem;
import com.example.food_management_backend.repo.FoodItemRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class FoodItemService {
    private final FoodItemRepository repository;

    public FoodItemService(FoodItemRepository repository) {
        this.repository = repository;
    }

    public List<FoodItem> getAllFoodItems() {
        return repository.findAll();
    }

    public FoodItem addFoodItem(FoodItem foodItem) {
        return repository.save(foodItem);
    }

    public Optional<FoodItem> getFoodItemById(int id) {
       Optional<FoodItem> f = Optional.of(repository.getReferenceById(((long) id)));
       return f;
    }

    public FoodItem saveFoodItem(FoodItem food) {
        FoodItem upfood =  repository.save(food);
        return upfood;
    }
}
