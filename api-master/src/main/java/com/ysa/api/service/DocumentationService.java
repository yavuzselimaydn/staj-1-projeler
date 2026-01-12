package com.ysa.api.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ysa.api.dto.documentation.*;
import com.ysa.api.dto.request.SaveDocumentationRequestDTO;
import com.ysa.api.dto.response.DocProductSelectResponseDTO;
import com.ysa.api.dto.response.DocumentationResponseDTO;
import com.ysa.api.exception.BadRequestException;
import com.ysa.api.exception.ResourceNotFoundException;
import com.ysa.api.model.Documentation;
import com.ysa.api.model.Product;
import com.ysa.api.repository.DocumentationRepository;
import com.ysa.api.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class DocumentationService {

    private final DocumentationRepository documentationRepository;
    private final ProductRepository productRepository;
    private final ObjectMapper objectMapper;

    @Transactional(readOnly = true)
    public List<DocProductSelectResponseDTO> getDocProducts() {
        return productRepository.findAll().stream()
                .map(product -> {
                    String categoryName = product.getCategory() != null ? product.getCategory().getName() : "Uncategorized";

                    return new DocProductSelectResponseDTO(
                            product.getId(),
                            product.getTitle(),
                            categoryName,
                            product.getVersion()
                    );
                })
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public DocumentationResponseDTO getDocumentationByProductId(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Ürün bulunamadı ID: " + productId));

        Documentation doc = documentationRepository.findByProductId(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Bu ürün için dokümantasyon bulunamadı."));

        try {
            List<DocSectionDTO> sections = objectMapper.readValue(
                    doc.getSectionsJson(), new TypeReference<>() {}
            );

            Map<String, DocPageDTO> pages = objectMapper.readValue(
                    doc.getPagesJson(), new TypeReference<>() {}
            );

            return new DocumentationResponseDTO(
                    product.getTitle(),
                    doc.getVersion(),
                    sections,
                    pages
            );

        } catch (JsonProcessingException e) {
            log.error("Dokümantasyon verisi okunurken JSON hatası oluştu. Product ID: {}", productId, e);
            throw new RuntimeException("Dokümantasyon verisi işlenirken hata oluştu.", e);
        }
    }

    @Transactional
    public void createDocumentation(Long productId, SaveDocumentationRequestDTO request) {
        log.info("Yeni dokümantasyon oluşturuluyor. Product ID: {}", productId);

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Ürün bulunamadı ID: " + productId));

        if (documentationRepository.findByProductId(productId).isPresent()) {
            throw new BadRequestException("Bu ürünün zaten bir dokümantasyonu var. PUT kullanın.");
        }

        Documentation doc = new Documentation();
        doc.setProduct(product);
        mapDtoToEntity(doc, request);

        documentationRepository.save(doc);

        log.info("Dokümantasyon başarıyla kaydedildi. Doc ID: {}", doc.getId());
    }

    @Transactional
    public void updateDocumentation(Long productId, SaveDocumentationRequestDTO request) {
        log.info("Dokümantasyon güncelleniyor. Product ID: {}", productId);

        Documentation doc = documentationRepository.findByProductId(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Güncellenecek dokümantasyon bulunamadı."));

        mapDtoToEntity(doc, request);
        documentationRepository.save(doc);

        // LOG: Başarılı
        log.info("Dokümantasyon güncellemesi tamamlandı. Doc ID: {}", doc.getId());
    }

    @Transactional
    public void deleteDocumentation(Long productId) {
        log.warn("Dokümantasyon silme isteği alındı! Product ID: {}", productId);

        Documentation doc = documentationRepository.findByProductId(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Silinecek dokümantasyon bulunamadı."));

        documentationRepository.delete(doc);

        log.info("Dokümantasyon başarıyla silindi. Product ID: {}", productId);
    }

    private void mapDtoToEntity(Documentation doc, SaveDocumentationRequestDTO request) {
        doc.setVersion(request.version());
        try {
            doc.setSectionsJson(objectMapper.writeValueAsString(request.sections()));
            doc.setPagesJson(objectMapper.writeValueAsString(request.pages()));
        } catch (JsonProcessingException e) {
            log.error("Dokümantasyon DTO -> JSON dönüşüm hatası.", e);
            throw new RuntimeException("JSON dönüşüm hatası.", e);
        }
    }
}