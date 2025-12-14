package com.example.foodWorld.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import com.example.foodWorld.model.Restaurant;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantResponse {
    private Long id;
    private String name;
    private String description;
    private String address;
    private String phoneNumber;
    private String logoUrl;
    private LocalDateTime createdAt;
    private List<MenuItemResponse> menuItems;

    public static RestaurantResponse from(Restaurant restaurant) {
        RestaurantResponse response = new RestaurantResponse();
        response.setId(restaurant.getId());
        response.setName(restaurant.getName());
        response.setDescription(restaurant.getDescription());
        response.setAddress(restaurant.getAddress());
        response.setPhoneNumber(restaurant.getPhoneNumber());
        response.setLogoUrl(restaurant.getLogoUrl());
        response.setCreatedAt(restaurant.getCreatedAt());
        if (restaurant.getMenuItems() != null) {
            response.setMenuItems(restaurant.getMenuItems().stream()
                    .map(MenuItemResponse::from)
                    .collect(Collectors.toList()));
        }
        return response;
    }
}

