package com.ysa.api.repository;

import com.ysa.api.model.Documentation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface DocumentationRepository extends JpaRepository<Documentation, Long> {
    Optional<Documentation> findByProductId(Long productId);
}