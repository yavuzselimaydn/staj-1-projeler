package com.ysa.api.controller;

import com.ysa.api.dto.response.AdminReviewResponseDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/reviews")
@RequiredArgsConstructor
public class AdminReviewController {

    private final ReviewService reviewService;

    @GetMapping
    public ResponseEntity<SuccessResponseDTO<List<AdminReviewResponseDTO>>> getAllReviews() {
        List<AdminReviewResponseDTO> reviews = reviewService.getAllReviews();
        return new ResponseEntity<>(new SuccessResponseDTO<>(reviews), HttpStatus.OK);
    }
}