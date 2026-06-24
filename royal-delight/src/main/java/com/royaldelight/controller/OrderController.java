package com.royaldelight.controller;

import com.royaldelight.model.ApiResponseDTO;
import com.royaldelight.model.Order;
import com.royaldelight.model.OrderRequestDTO;
import com.royaldelight.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class OrderController {
    
    private final OrderService orderService;
    
    @PostMapping
    public ResponseEntity<ApiResponseDTO<Map<String, Object>>> placeOrder(@Valid @RequestBody OrderRequestDTO request) {
        Order order = orderService.placeOrder(request);
        
        // Create simple DTO map to avoid JSON serialization issues
        Map<String, Object> orderData = new HashMap<>();
        orderData.put("id", order.getId());
        orderData.put("customerName", order.getCustomerName());
        orderData.put("phoneNumber", order.getPhoneNumber());
        orderData.put("address", order.getAddress());
        orderData.put("totalAmount", order.getTotalAmount());
        orderData.put("deliveryCharge", order.getDeliveryCharge());
        orderData.put("paymentMethod", order.getPaymentMethod());
        orderData.put("orderStatus", order.getOrderStatus());
        orderData.put("orderDate", order.getOrderDate());
        
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponseDTO.success("Order placed successfully", orderData));
    }
    
    @GetMapping
    public ResponseEntity<ApiResponseDTO<List<Order>>> getAllOrders() {
        List<Order> orders = orderService.getAllOrders();
        return ResponseEntity.ok(ApiResponseDTO.success("Orders retrieved", orders));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponseDTO<Order>> getOrderById(@PathVariable Long id) {
        Order order = orderService.getOrderById(id);
        return ResponseEntity.ok(ApiResponseDTO.success("Order retrieved", order));
    }
    
    @GetMapping("/phone/{phoneNumber}")
    public ResponseEntity<ApiResponseDTO<List<Order>>> getOrdersByPhone(@PathVariable String phoneNumber) {
        List<Order> orders = orderService.getOrdersByPhone(phoneNumber);
        return ResponseEntity.ok(ApiResponseDTO.success("Orders retrieved", orders));
    }
    
    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponseDTO<Void>> updateStatus(
            @PathVariable Long id, @RequestParam String status) {
        orderService.updateOrderStatus(id, status);
        return ResponseEntity.ok(ApiResponseDTO.success("Status updated", null));
    }
}