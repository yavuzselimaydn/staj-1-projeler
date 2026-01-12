package com.ysa.api.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;

@Getter
@Setter
@Entity
@Table(name = "reviews")
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String username; // Yorum yapan kullanici adi

    @Column(nullable = false)
    private Integer rating; // 0-5 arasi puan

    @Column(columnDefinition = "TEXT")
    private String content; // Yorum metni

    @CreationTimestamp
    private Instant createdAt;

    // Hangi urune yapildi?
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;
}