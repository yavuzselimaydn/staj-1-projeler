package com.ysa.api.repository;

import com.ysa.api.model.ProductImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductImageRepository extends JpaRepository<ProductImage, Long> {
    // Şimdilik JpaRepository'nin sağladığı (save, delete...) metotları yeterli
}