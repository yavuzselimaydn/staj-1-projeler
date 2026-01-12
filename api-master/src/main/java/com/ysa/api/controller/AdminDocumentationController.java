package com.ysa.api.controller;

import com.ysa.api.dto.request.SaveDocumentationRequestDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.service.DocumentationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminDocumentationController {

    private final DocumentationService documentationService;

    @PostMapping("/products/{productId}/documentation")
    public ResponseEntity<SuccessResponseDTO<String>> createDocumentation(
            @PathVariable Long productId,
            @RequestBody SaveDocumentationRequestDTO request
    ) {
        documentationService.createDocumentation(productId, request);
        return new ResponseEntity<>(
                new SuccessResponseDTO<>("Dokümantasyon başarıyla oluşturuldu."),
                HttpStatus.CREATED
        );
    }

    @PutMapping("/products/{productId}/documentation")
    public ResponseEntity<SuccessResponseDTO<String>> updateDocumentation(
            @PathVariable Long productId,
            @RequestBody SaveDocumentationRequestDTO request
    ) {
        documentationService.updateDocumentation(productId, request);
        return new ResponseEntity<>(
                new SuccessResponseDTO<>("Dokümantasyon başarıyla güncellendi."),
                HttpStatus.OK
        );
    }

    @DeleteMapping("/products/{productId}/documentation")
    public ResponseEntity<SuccessResponseDTO<String>> deleteDocumentation(
            @PathVariable Long productId
    ) {
        documentationService.deleteDocumentation(productId);
        return new ResponseEntity<>(
                new SuccessResponseDTO<>("Dokümantasyon başarıyla silindi."),
                HttpStatus.OK
        );
    }
}