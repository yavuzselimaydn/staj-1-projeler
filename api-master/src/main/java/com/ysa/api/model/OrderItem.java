package com.ysa.api.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@Entity
@Table(name = "order_items")
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order; // Bu kalemin hangi siparişe ait olduğu

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id") // nullable=true olabilir (ürün silinse bile sipariş kalsın)
    private Product product; // Bu kalemin hangi ürün olduğu

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal priceAtPurchase; // Satın alındığı andaki fiyat
}