package com.ysa.api.model;

import com.ysa.api.model.enums.OrderStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "orders") // 'order' SQL'de özel bir komut olduğu için çoğul 'orders' kullanmak daha güvenlidir
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY) // Birçok (Many) Sipariş bir (One) Kullanıcıya aittir
    @JoinColumn(name = "user_id", nullable = false) // İlişki için kullanılacak sütun
    private User user;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalPrice;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OrderStatus status;

    @CreationTimestamp
    private Instant createdAt;

    // Bir (One) Sipariş, çok (Many) Sipariş Kalemine sahiptir
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> orderItems;
}