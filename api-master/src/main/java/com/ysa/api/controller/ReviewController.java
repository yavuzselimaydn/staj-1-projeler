package com.ysa.api.controller;

import com.ysa.api.dto.request.CreateReviewRequestDTO;
import com.ysa.api.dto.response.ReviewResponseDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping("/products/{productId}/reviews")
    public ResponseEntity<SuccessResponseDTO<List<ReviewResponseDTO>>> getProductReviews(
            @PathVariable Long productId
    ) {
        List<ReviewResponseDTO> reviews = reviewService.getReviewsByProduct(productId);
        return new ResponseEntity<>(new SuccessResponseDTO<>(reviews), HttpStatus.OK);
    }

    @PostMapping("/products/{productId}/reviews")
    public ResponseEntity<SuccessResponseDTO<ReviewResponseDTO>> addReview(
            @PathVariable Long productId,
            @Valid @RequestBody CreateReviewRequestDTO request
    ) {
        ReviewResponseDTO response = reviewService.addReview(productId, request);
        return new ResponseEntity<>(new SuccessResponseDTO<>(response), HttpStatus.CREATED);
    }

    @PutMapping("/reviews/{reviewId}")
    public ResponseEntity<SuccessResponseDTO<ReviewResponseDTO>> updateReview(
            @PathVariable Long reviewId,
            @Valid @RequestBody CreateReviewRequestDTO request
    ) {
        ReviewResponseDTO response = reviewService.updateReview(reviewId, request);
        return new ResponseEntity<>(new SuccessResponseDTO<>(response), HttpStatus.OK);
    }

    @DeleteMapping("/reviews/{reviewId}")
    public ResponseEntity<SuccessResponseDTO<String>> deleteReview(@PathVariable Long reviewId) {
        reviewService.deleteReview(reviewId);
        return new ResponseEntity<>(new SuccessResponseDTO<>("Yorum başarıyla silindi."), HttpStatus.OK);
    }
}