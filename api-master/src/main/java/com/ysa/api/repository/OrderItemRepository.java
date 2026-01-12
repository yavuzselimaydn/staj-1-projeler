package com.ysa.api.repository;

import com.ysa.api.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    // Genellikle doğrudan çağrılmaz, Order üzerinden (cascade) yönetilir.
}