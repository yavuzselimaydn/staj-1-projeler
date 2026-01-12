package com.ysa.api.controller;

import com.ysa.api.dto.request.CreateCategoryDTO;
import com.ysa.api.dto.request.CreateTechDTO;
import com.ysa.api.dto.response.CategoryResponseDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.model.Category;
import com.ysa.api.model.Technology;
import com.ysa.api.service.MetadataService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class MetadataController {

    private final MetadataService metadataService;

    @GetMapping("/categories")
    public ResponseEntity<SuccessResponseDTO<List<CategoryResponseDTO>>> getCategories() {
        return new ResponseEntity<>(
                new SuccessResponseDTO<>(metadataService.getAllCategories()),
                HttpStatus.OK
        );
    }

    @GetMapping("/technologies")
    public ResponseEntity<SuccessResponseDTO<List<Technology>>> getAllTechnologies() {
        return new ResponseEntity<>(new SuccessResponseDTO<>(metadataService.getAllTechnologies()), HttpStatus.OK);
    }

    @GetMapping("/categories/{categoryId}/technologies")
    public ResponseEntity<SuccessResponseDTO<List<Technology>>> getTechsByCategory(@PathVariable Long categoryId) {
        return new ResponseEntity<>(new SuccessResponseDTO<>(metadataService.getTechnologiesByCategory(categoryId)), HttpStatus.OK);
    }

    @PostMapping("/admin/categories")
    public ResponseEntity<SuccessResponseDTO<List<CategoryResponseDTO>>> createCategories(@RequestBody List<CreateCategoryDTO> requests) {
        return new ResponseEntity<>(
                new SuccessResponseDTO<>(metadataService.createCategories(requests)),
                HttpStatus.CREATED
        );
    }

    @PostMapping("/admin/technologies")
    public ResponseEntity<SuccessResponseDTO<List<Technology>>> createTechnologies(@RequestBody List<CreateTechDTO> requests) {
        return new ResponseEntity<>(
                new SuccessResponseDTO<>(metadataService.createTechnologies(requests)),
                HttpStatus.CREATED
        );
    }

    @PutMapping("/admin/categories/{id}")
    public ResponseEntity<SuccessResponseDTO<Category>> updateCategory(
            @PathVariable Long id,
            @RequestBody CreateCategoryDTO request
    ) {
        return new ResponseEntity<>(
                new SuccessResponseDTO<>(metadataService.updateCategory(id, request)),
                HttpStatus.OK
        );
    }

    @DeleteMapping("/admin/categories/{id}")
    public ResponseEntity<SuccessResponseDTO<String>> deleteCategory(@PathVariable Long id) {
        metadataService.deleteCategory(id);
        return new ResponseEntity<>(
                new SuccessResponseDTO<>("Kategori başarıyla silindi."),
                HttpStatus.OK
        );
    }

    @PutMapping("/admin/technologies/{id}")
    public ResponseEntity<SuccessResponseDTO<Technology>> updateTechnology(
            @PathVariable Long id,
            @RequestBody CreateTechDTO request
    ) {
        return new ResponseEntity<>(
                new SuccessResponseDTO<>(metadataService.updateTechnology(id, request)),
                HttpStatus.OK
        );
    }

    @DeleteMapping("/admin/technologies/{id}")
    public ResponseEntity<SuccessResponseDTO<String>> deleteTechnology(@PathVariable Long id) {
        metadataService.deleteTechnology(id);
        return new ResponseEntity<>(
                new SuccessResponseDTO<>("Teknoloji başarıyla silindi."),
                HttpStatus.OK
        );
    }
}