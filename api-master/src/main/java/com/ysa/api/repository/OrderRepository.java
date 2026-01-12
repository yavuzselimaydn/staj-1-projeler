package com.ysa.api.repository;

import com.ysa.api.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    // Bir kullanıcının tüm siparişlerini tarihe göre tersten sıralı getir
    List<Order> findByUserIdOrderByCreatedAtDesc(Long userId);
}