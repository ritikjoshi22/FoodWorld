package com.example.foodWorld.service;

import com.example.foodWorld.dto.CartItemRequest;
import com.example.foodWorld.response.CartResponse;

public interface CartService {
    CartResponse getCart(String userEmail);
    CartResponse addItemToCart(String userEmail, CartItemRequest request);
    CartResponse updateCartItemQuantity(String userEmail, Long cartItemId, Integer quantity);
    CartResponse removeItemFromCart(String userEmail, Long cartItemId);
    void clearCart(String userEmail);
}

