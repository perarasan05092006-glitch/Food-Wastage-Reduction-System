package com.example.food_management_backend.controllers;


import com.example.food_management_backend.models.User;
import com.example.food_management_backend.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {
    @Autowired
    private UserService userService;
    // Register User
    @PostMapping("/register")
    public String registerUser(@RequestBody User user) {
        if (userService.isUserExists(user.getUsername())) {
            return "User Already Exist!";
        }
        userService.saveUser(user);
        return "User Registered";
    }

    // Login User
    @PostMapping("/login")
    public String loginUser(@RequestBody User user) {
        if (userService.isValidUser(user.getUsername(), user.getPassword())) {
            return "Login successful!";
        } else {
            return "Invalid Credentials..";
        }
    }
}
