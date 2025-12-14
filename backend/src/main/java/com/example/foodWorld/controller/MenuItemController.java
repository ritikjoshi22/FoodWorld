package com.example.foodWorld.controller;

import com.example.foodWorld.response.ApiResponse;
import com.example.foodWorld.response.MenuItemResponse;
import com.example.foodWorld.service.RestaurantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/menu-items")
@CrossOrigin(origins = "*")
public class MenuItemController {

    @Autowired
    private RestaurantService restaurantService;

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<MenuItemResponse>> getMenuItemById(@PathVariable Long id) {
        MenuItemResponse menuItem = restaurantService.getMenuItemById(id);
        return ResponseEntity.ok(ApiResponse.success(menuItem));
    }
}
