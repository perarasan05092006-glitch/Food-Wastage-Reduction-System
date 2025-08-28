package com.example.food_management_backend.services;


import com.example.food_management_backend.models.User;
import com.example.food_management_backend.repo.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Save new user
    public void saveUser(User user) {
        userRepository.save(user);
    }

    // Check if user already exists
    public boolean isUserExists(String username) {
        return userRepository.existsByUsername(username);
    }

    // Validate user login credentials
    public boolean isValidUser(String username, String password) {
        User user = userRepository.findByUsername(username);
        return user != null && user.getPassword().equals(password);
    }
}
