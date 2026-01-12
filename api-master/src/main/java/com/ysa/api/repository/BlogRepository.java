package com.ysa.api.repository;

import com.ysa.api.model.Blog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BlogRepository extends JpaRepository<Blog, Long> {
    // Blogları tarihe göre tersten sırala (En yeni en üstte)
    List<Blog> findAllByOrderByCreatedAtDesc();
}