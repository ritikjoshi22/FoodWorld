package com.example.foodWorld.controller;

import com.example.foodWorld.dto.MenuItemRequest;
import com.example.foodWorld.dto.RestaurantRequest;
import com.example.foodWorld.response.ApiResponse;
import com.example.foodWorld.response.MenuItemResponse;
import com.example.foodWorld.response.RestaurantResponse;
import com.example.foodWorld.service.RestaurantService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private RestaurantService restaurantService;

    @PostMapping("/restaurants")
    public ResponseEntity<ApiResponse<RestaurantResponse>> createRestaurant(
            @Valid @RequestBody RestaurantRequest request) {
        RestaurantResponse restaurant = restaurantService.createRestaurant(request);
        return ResponseEntity.ok(ApiResponse.success("Restaurant created successfully", restaurant));
    }

    @PutMapping("/restaurants/{id}")
    public ResponseEntity<ApiResponse<RestaurantResponse>> updateRestaurant(
            @PathVariable Long id,
            @Valid @RequestBody RestaurantRequest request) {
        RestaurantResponse restaurant = restaurantService.updateRestaurant(id, request);
        return ResponseEntity.ok(ApiResponse.success("Restaurant updated successfully", restaurant));
    }

    @DeleteMapping("/restaurants/{id}")
    public ResponseEntity<ApiResponse<Object>> deleteRestaurant(@PathVariable Long id) {
        restaurantService.deleteRestaurant(id);
        return ResponseEntity.ok(ApiResponse.success("Restaurant deleted successfully", null));
    }

    @PostMapping("/restaurants/{restaurantId}/menu-items")
    public ResponseEntity<ApiResponse<MenuItemResponse>> addMenuItem(
            @PathVariable Long restaurantId,
            @Valid @RequestBody MenuItemRequest request) {
        MenuItemResponse menuItem = restaurantService.addMenuItem(restaurantId, request);
        return ResponseEntity.ok(ApiResponse.success("Menu item added successfully", menuItem));
    }

    @PutMapping("/restaurants/{restaurantId}/menu-items/{menuItemId}")
    public ResponseEntity<ApiResponse<MenuItemResponse>> updateMenuItem(
            @PathVariable Long restaurantId,
            @PathVariable Long menuItemId,
            @Valid @RequestBody MenuItemRequest request) {
        MenuItemResponse menuItem = restaurantService.updateMenuItem(restaurantId, menuItemId, request);
        return ResponseEntity.ok(ApiResponse.success("Menu item updated successfully", menuItem));
    }

    @DeleteMapping("/restaurants/{restaurantId}/menu-items/{menuItemId}")
    public ResponseEntity<ApiResponse<Object>> deleteMenuItem(
            @PathVariable Long restaurantId,
            @PathVariable Long menuItemId) {
        restaurantService.deleteMenuItem(restaurantId, menuItemId);
        return ResponseEntity.ok(ApiResponse.success("Menu item deleted successfully", null));
    }
}
