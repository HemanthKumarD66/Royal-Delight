package com.royaldelight.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartDTO {
    private List<CartItemDTO> items;
    private BigDecimal subtotal;
    private BigDecimal deliveryCharge;
    private BigDecimal total;
    private int itemCount;
}