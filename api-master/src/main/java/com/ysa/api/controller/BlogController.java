package com.ysa.api.controller;

import com.ysa.api.dto.response.BlogDetailResponseDTO;
import com.ysa.api.dto.response.BlogListResponseDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.service.BlogService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/blogs")
@RequiredArgsConstructor
public class BlogController {

    private final BlogService blogService;

    @GetMapping
    public ResponseEntity<SuccessResponseDTO<List<BlogListResponseDTO>>> getAllBlogs() {
        List<BlogListResponseDTO> blogs = blogService.getAllBlogs();
        return new ResponseEntity<>(new SuccessResponseDTO<>(blogs), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<SuccessResponseDTO<BlogDetailResponseDTO>> getBlogById(@PathVariable Long id) {
        BlogDetailResponseDTO blog = blogService.getBlogById(id);
        return new ResponseEntity<>(new SuccessResponseDTO<>(blog), HttpStatus.OK);
    }
}