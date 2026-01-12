package com.ysa.api.controller;

import com.ysa.api.dto.response.DocProductSelectResponseDTO;
import com.ysa.api.dto.response.DocumentationResponseDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.service.DocumentationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class DocumentationController {

    private final DocumentationService documentationService;

    @GetMapping("/documentation/products")
    public ResponseEntity<SuccessResponseDTO<List<DocProductSelectResponseDTO>>> getDocProducts() {
        List<DocProductSelectResponseDTO> list = documentationService.getDocProducts();
        return new ResponseEntity<>(new SuccessResponseDTO<>(list), HttpStatus.OK);
    }

    @GetMapping("/products/{productId}/documentation")
    public ResponseEntity<SuccessResponseDTO<DocumentationResponseDTO>> getDocumentation(
            @PathVariable Long productId
    ) {
        var response = documentationService.getDocumentationByProductId(productId);
        return new ResponseEntity<>(new SuccessResponseDTO<>(response), HttpStatus.OK);
    }
}