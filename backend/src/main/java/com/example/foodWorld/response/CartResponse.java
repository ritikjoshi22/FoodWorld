package com.example.foodWorld.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

import com.example.foodWorld.model.Cart;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartResponse {
    private Long id;
    private Long userId;
    private List<CartItemResponse> cartItems;
    private BigDecimal total;

    public static CartResponse from(Cart cart) {
        CartResponse response = new CartResponse();
        response.setId(cart.getId());
        response.setUserId(cart.getUser().getId());
        response.setCartItems(cart.getCartItems().stream()
                .map(CartItemResponse::from)
                .collect(Collectors.toList()));
        response.setTotal(cart.getTotal());
        return response;
    }
}

