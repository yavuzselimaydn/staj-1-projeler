package com.ysa.api.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ysa.api.dto.request.CreateProductRequestDTO;
import com.ysa.api.dto.response.ProductResponseDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.service.ProductService;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validator;
import com.ysa.api.exception.BadRequestException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/products")
@RequiredArgsConstructor
public class AdminProductController {

    private final ProductService productService;
    private final ObjectMapper objectMapper;
    private final Validator validator;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<SuccessResponseDTO<ProductResponseDTO>> createProduct(
            @RequestPart("product") String productJson,
            @RequestPart("images") List<MultipartFile> images
    ) {

        CreateProductRequestDTO requestDto;
        try {
            requestDto = objectMapper.readValue(productJson, CreateProductRequestDTO.class);
        } catch (Exception e) {
            throw new RuntimeException("Product JSON verisi okunamadı/geçersiz.", e);
        }

        Set<ConstraintViolation<CreateProductRequestDTO>> violations = validator.validate(requestDto);
        if (!violations.isEmpty()) {
            String errorMessage = violations.stream()
                    .map(ConstraintViolation::getMessage)
                    .collect(Collectors.joining(", "));

            throw new BadRequestException(errorMessage);
        }

        ProductResponseDTO newProduct = productService.createProduct(requestDto, images);

        return new ResponseEntity<>(
                new SuccessResponseDTO<>(newProduct),
                HttpStatus.CREATED
        );
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<SuccessResponseDTO<ProductResponseDTO>> updateProduct(
            @PathVariable Long id,
            @RequestPart("product") String productJson,
            @RequestPart(value = "images", required = false) List<MultipartFile> files
    ) {
        CreateProductRequestDTO requestDto;
        try {
            requestDto = objectMapper.readValue(productJson, CreateProductRequestDTO.class);
        } catch (Exception e) {
            throw new RuntimeException("Product JSON verisi okunamadı/geçersiz.", e);
        }

        Set<ConstraintViolation<CreateProductRequestDTO>> violations = validator.validate(requestDto);
        if (!violations.isEmpty()) {
            String errorMessage = violations.stream()
                    .map(ConstraintViolation::getMessage)
                    .collect(Collectors.joining(", "));
            throw new BadRequestException(errorMessage);
        }

        ProductResponseDTO updatedProduct = productService.updateProduct(id, requestDto, files);

        return new ResponseEntity<>(
                new SuccessResponseDTO<>(updatedProduct),
                HttpStatus.OK
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<SuccessResponseDTO<String>> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);

        return new ResponseEntity<>(
                new SuccessResponseDTO<>("Ürün (ID: " + id + ") başarıyla silindi."),
                HttpStatus.OK
        );
    }
}