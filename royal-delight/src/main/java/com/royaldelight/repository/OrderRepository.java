package com.royaldelight.repository;

import com.royaldelight.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;


public interface OrderRepository extends JpaRepository<Order, Long> {
    
    List<Order> findByPhoneNumberOrderByOrderDateDesc(String phoneNumber);
    
    @Query("SELECT o FROM Order o ORDER BY o.orderDate DESC")
    List<Order> findAllOrderByDateDesc();
    
    @Query("SELECT COUNT(o) FROM Order o WHERE o.orderStatus = 'PLACED'")
    Long countPendingOrders();
}