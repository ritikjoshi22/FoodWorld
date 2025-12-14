package com.example.foodWorld.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class OrderRequest {
    @NotBlank(message = "Delivery address is required")
    private String deliveryAddress;

    private String notes;
}
