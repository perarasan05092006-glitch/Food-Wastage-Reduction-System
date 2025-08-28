package com.example.food_management_backend.controllers;

import com.example.food_management_backend.models.FoodItem;
import com.example.food_management_backend.services.FoodItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.Optional;


@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allow frontend requests
public class FoodItemController {
    @Autowired
    private FoodItemService service;



    @GetMapping("/food")
    public List<FoodItem> getAllFoodItems() {
        return service.getAllFoodItems();
    }

    @PostMapping("/food")
    public FoodItem donateFood(@RequestBody FoodItem foodItem) {
        System.out.println(foodItem.toString());
        System.out.println(foodItem.getFoodName());
        System.out.println(foodItem.getDescription());
        return service.addFoodItem(foodItem);
    }

    @PutMapping("food/{id}/status")
    public ResponseEntity<?> updateFoodStatus(@PathVariable int id, @RequestBody Map<String, String> request) {
        String newStatus = request.get("status");
        Optional<FoodItem> optionalFood = service.getFoodItemById(id);
        if (optionalFood.isPresent()) {
            FoodItem food = optionalFood.get();
            food.setStatus(newStatus);
            FoodItem updatedFood = service.saveFoodItem(food);
            return ResponseEntity.ok(updatedFood);
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Food item not found");
    }
}
