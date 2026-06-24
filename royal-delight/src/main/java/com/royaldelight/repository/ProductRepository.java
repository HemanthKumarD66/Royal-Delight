package com.royaldelight.repository;

import com.royaldelight.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;


public interface ProductRepository extends JpaRepository<Product, Long> {
    
    List<Product> findByIsAvailableTrue();
    
    List<Product> findByNameContainingIgnoreCaseAndIsAvailableTrue(String name);
    
    List<Product> findByCategoryAndIsAvailableTrue(String category);
    
    @Query("SELECT p FROM Product p WHERE p.isAvailable = true ORDER BY p.createdAt DESC")
    List<Product> findAllAvailableOrderByCreatedAtDesc();
}