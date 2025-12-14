package com.example.foodWorld.service;

import com.example.foodWorld.dto.MenuItemRequest;
import com.example.foodWorld.dto.RestaurantRequest;
import com.example.foodWorld.response.MenuItemResponse;
import com.example.foodWorld.response.RestaurantResponse;

import java.util.List;

public interface RestaurantService {
    RestaurantResponse createRestaurant(RestaurantRequest request);
    RestaurantResponse updateRestaurant(Long id, RestaurantRequest request);
    void deleteRestaurant(Long id);
    List<RestaurantResponse> getAllRestaurants();
    RestaurantResponse getRestaurantById(Long id);
    MenuItemResponse addMenuItem(Long restaurantId, MenuItemRequest request);
    MenuItemResponse updateMenuItem(Long restaurantId, Long menuItemId, MenuItemRequest request);
    void deleteMenuItem(Long restaurantId, Long menuItemId);
    List<MenuItemResponse> getMenuItemsByRestaurant(Long restaurantId);
    MenuItemResponse getMenuItemById(Long menuItemId);
}

