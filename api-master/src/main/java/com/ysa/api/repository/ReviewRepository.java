package com.ysa.api.repository;

import com.ysa.api.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    // Bir ürünün tüm yorumlarını getir (Yeniden eskiye)
    List<Review> findByProductIdOrderByCreatedAtDesc(Long productId);

    // Bu kullanıcı bu ürüne yorum yapmış mı? (True/False döner)
    boolean existsByProductIdAndUsername(Long productId, String username);
}