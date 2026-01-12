package com.ysa.api.controller;

import com.ysa.api.dto.request.CreateBlogRequestDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.service.BlogService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/blogs")
@RequiredArgsConstructor
public class AdminBlogController {

    private final BlogService blogService;

    @PostMapping
    public ResponseEntity<SuccessResponseDTO<String>> createBlog(@Valid @RequestBody CreateBlogRequestDTO request) {
        blogService.createBlog(request);
        return new ResponseEntity<>(new SuccessResponseDTO<>("Blog yazısı başarıyla oluşturuldu."), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SuccessResponseDTO<String>> updateBlog(
            @PathVariable Long id,
            @Valid @RequestBody CreateBlogRequestDTO request
    ) {
        blogService.updateBlog(id, request);
        return new ResponseEntity<>(new SuccessResponseDTO<>("Blog yazısı güncellendi."), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<SuccessResponseDTO<String>> deleteBlog(@PathVariable Long id) {
        blogService.deleteBlog(id);
        return new ResponseEntity<>(new SuccessResponseDTO<>("Blog yazısı silindi."), HttpStatus.OK);
    }
}