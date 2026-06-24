package com.royaldelight.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderRequestDTO {
    
    @NotBlank(message = "Name is required")
    private String customerName;
    
    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[0-9]{10,15}$", message = "Please enter a valid phone number")
    private String phoneNumber;
    
    @NotBlank(message = "Address is required")
    private String address;
    
    @NotEmpty(message = "Cart cannot be empty")
    private List<CartItemDTO> items;
    
    private String paymentMethod = "CASH_ON_DELIVERY";
}