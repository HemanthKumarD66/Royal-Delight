package com.royaldelight.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {
    
    @GetMapping("/")
    public String home() {
        return "index";
    }
    
    @GetMapping("/cart")
    public String cart() {
        return "cart";
    }
    
    @GetMapping("/payment")
    public String payment() {
        return "payment";
    }
    
    @GetMapping("/success")
    public String success() {
        return "success";
    }
    
    @GetMapping("/admin")
    public String admin() {
        return "admin/dashboard";
    }
    
    @GetMapping("/admin/products")
    public String adminProducts() {
        return "admin/products";
    }
    
    @GetMapping("/admin/orders")
    public String adminOrders() {
        return "admin/orders";
    }
}