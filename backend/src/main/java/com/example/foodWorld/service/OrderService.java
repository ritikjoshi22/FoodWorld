package com.example.foodWorld.service;

import com.example.foodWorld.dto.OrderRequest;
import com.example.foodWorld.model.enums.OrderStatus;
import com.example.foodWorld.response.OrderResponse;

import java.util.List;

public interface OrderService {
    OrderResponse placeOrder(String userEmail, OrderRequest request);
    OrderResponse updateOrderStatus(Long orderId, OrderStatus status);
    List<OrderResponse> getUserOrders(String userEmail);
    OrderResponse getOrderById(String userEmail, Long orderId);
    List<OrderResponse> getAllOrders();
    List<OrderResponse> getOrdersByStatus(OrderStatus status);
}

