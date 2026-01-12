package com.ysa.api.service;

import com.ysa.api.dto.request.*;
import com.ysa.api.dto.response.ProductListResponseDTO;
import com.ysa.api.dto.response.ProductResponseDTO;
import com.ysa.api.exception.ResourceNotFoundException;
import com.ysa.api.mapper.ProductMapper;
import com.ysa.api.model.*;
import com.ysa.api.repository.CategoryRepository;
import com.ysa.api.repository.ProductRepository;
import com.ysa.api.repository.TechnologyRepository;
import com.ysa.api.utils.ProductImageHelper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductService {

    private final ProductRepository productRepository;
    private final FileStorageService fileStorageService;
    private final TechnologyRepository technologyRepository;
    private final CategoryRepository categoryRepository;
    private final ProductImageHelper productImageHelper;

    @Transactional(readOnly = true)
    public List<ProductListResponseDTO> getAllProducts() {
        return productRepository.findAll().stream()
                .map(ProductListResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ProductResponseDTO getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ürün bulunamadı. ID: " + id));
        return ProductResponseDTO.fromEntity(product);
    }

    @Transactional
    public ProductResponseDTO createProduct(CreateProductRequestDTO request, List<MultipartFile> files) {
        log.info("Yeni ürün oluşturma işlemi başladı. Başlık: {}", request.title());

        Product newProduct = new Product();

        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Kategori bulunamadı ID: " + request.categoryId()));
        newProduct.setCategory(category);

        if (request.techIds() != null && !request.techIds().isEmpty()) {
            List<Technology> techs = technologyRepository.findAllById(request.techIds());
            Set<Long> uniqueRequestedIds = new HashSet<>(request.techIds());

            if (techs.size() != uniqueRequestedIds.size()) {
                throw new ResourceNotFoundException("Seçilen teknolojilerden bazıları veritabanında bulunamadı.");
            }
            newProduct.setTechStack(new HashSet<>(techs));
        } else {
            newProduct.getTechStack().clear();
        }

        newProduct.setTitle(request.title());
        newProduct.setPrice(request.price());
        newProduct.setDiscountPrice(request.discount_price());
        newProduct.setVersion(request.version());
        newProduct.setShortDescription(request.short_description());

        ProductMapper.mapComplexFields(newProduct, request);

        productImageHelper.uploadImages(newProduct, files, request.thumbnailIndex());

        Product savedProduct = productRepository.save(newProduct);

        log.info("Ürün başarıyla veritabanına kaydedildi. ID: {}, Kategori: {}", savedProduct.getId(), category.getName());

        return ProductResponseDTO.fromEntity(savedProduct);
    }

    @Transactional
    public ProductResponseDTO updateProduct(Long id, CreateProductRequestDTO request, List<MultipartFile> files) {
        log.info("Ürün güncelleme isteği alındı. ID: {}", id);

        Product productToUpdate = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Güncellenecek ürün bulunamadı. ID: " + id));

        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Kategori bulunamadı ID: " + request.categoryId()));
        productToUpdate.setCategory(category);

        if (request.techIds() != null && !request.techIds().isEmpty()) {
            List<Technology> techs = technologyRepository.findAllById(request.techIds());

            Set<Long> uniqueRequestedIds = new HashSet<>(request.techIds());
            if (techs.size() != uniqueRequestedIds.size()) {
                throw new ResourceNotFoundException("Seçilen teknolojilerden bazıları bulunamadı.");
            }
            productToUpdate.setTechStack(new HashSet<>(techs));
        } else {
            productToUpdate.getTechStack().clear();
        }

        if (files != null && !files.isEmpty()) {
            log.info("Ürün ID: {} için yeni resimler yüklendi, eskiler siliniyor.", id);

            List<String> oldImageKeys = productToUpdate.getImages().stream()
                    .map(image -> fileStorageService.extractKeyFromUrl(image.getImageUrl()))
                    .collect(Collectors.toList());
            fileStorageService.deleteFiles(oldImageKeys);

            productToUpdate.getImages().clear();

            productImageHelper.uploadImages(productToUpdate, files, request.thumbnailIndex());
        }

        productToUpdate.setTitle(request.title());
        productToUpdate.setPrice(request.price());
        productToUpdate.setDiscountPrice(request.discount_price());
        productToUpdate.setVersion(request.version());
        productToUpdate.setShortDescription(request.short_description());

        productToUpdate.getFeatures().clear();
        productToUpdate.getRequirements().clear();
        productToUpdate.getDependencies().clear();

        ProductMapper.mapComplexFields(productToUpdate, request);

        Product updatedProduct = productRepository.save(productToUpdate);

        log.info("Ürün güncelleme tamamlandı. ID: {}", id);

        return ProductResponseDTO.fromEntity(updatedProduct);
    }

    @Transactional
    public void deleteProduct(Long id) {
        log.warn("Ürün silme işlemi tetiklendi. ID: {}", id);

        Product productToDelete = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Silinecek ürün bulunamadı. ID: " + id));

        List<String> imageKeys = productToDelete.getImages().stream()
                .map(image -> fileStorageService.extractKeyFromUrl(image.getImageUrl()))
                .collect(Collectors.toList());

        if (!imageKeys.isEmpty()) {
            log.info("Ürüne ait {} adet görsel S3'ten temizleniyor.", imageKeys.size());
            fileStorageService.deleteFiles(imageKeys);
        }

        productRepository.delete(productToDelete);

        log.info("Ürün ve bağlı veriler başarıyla silindi. ID: {}", id);
    }
}