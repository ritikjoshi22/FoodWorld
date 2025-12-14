package com.example.foodWorld.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.example.foodWorld.model.MenuItem;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MenuItemResponse {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private String imageUrl;
    private Integer stock;
    private Boolean available;
    private Long restaurantId;
    private LocalDateTime createdAt;

    public static MenuItemResponse from(MenuItem menuItem) {
        MenuItemResponse response = new MenuItemResponse();
        response.setId(menuItem.getId());
        response.setName(menuItem.getName());
        response.setDescription(menuItem.getDescription());
        response.setPrice(menuItem.getPrice());
        response.setImageUrl(menuItem.getImageUrl());
        response.setStock(menuItem.getStock());
        response.setAvailable(menuItem.getAvailable());
        response.setRestaurantId(menuItem.getRestaurant().getId());
        response.setCreatedAt(menuItem.getCreatedAt());
        return response;
    }
}

