package com.ysa.api.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "product_images")
public class ProductImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product; // Bu resmin hangi ürüne ait olduğu

    @Column(nullable = false, columnDefinition = "TEXT")
    private String imageUrl; // Resmin S3 veya Cloudinary'deki tam URL'si

    @Column(nullable = false, columnDefinition = "boolean default false")
    private boolean isThumbnail = false; // Vitrin resmi mi? (Opsiyonel ama önerilir)
}