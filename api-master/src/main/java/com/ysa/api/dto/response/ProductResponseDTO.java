//package com.ysa.api.dto.response;
//
//import com.ysa.api.model.Product;
//import com.ysa.api.model.Technology; // Import
//import java.math.BigDecimal;
//import java.time.Instant;
//import java.util.List;
//import java.util.stream.Collectors;
//
//public record ProductResponseDTO(
//        Long id,
//        String title,
//        String version,
//        String category, // String
//        BigDecimal price,
//        BigDecimal discount_price,
//        List<String> tech, // List<String>
//        List<String> images,
//        String short_description,
//        ProductEditorDataDTO editor_description,
//        List<ProductFeatureDTO> features_list,
//        ProductTechDetailsDTO tech_details,
//        Double rating,
//        Integer reviews,
//        Instant created_at
//) {
//    public static ProductResponseDTO fromEntity(Product product) {
//        List<String> imageUrls = product.getImages().stream()
//                .map(img -> img.getImageUrl())
//                .collect(Collectors.toList());
//
//        // Tech Entity -> String Listesi
//        List<String> techNames = product.getTechStack().stream()
//                .map(Technology::getName)
//                .collect(Collectors.toList());
//
//        // Category Entity -> String Name
//        String categoryName = product.getCategory() != null ? product.getCategory().getName() : "Uncategorized";
//
//        return new ProductResponseDTO(
//                product.getId(),
//                product.getTitle(),
//                product.getVersion(),
//                categoryName, // Düzeltildi
//                product.getPrice(),
//                product.getDiscountPrice(),
//                techNames, // Düzeltildi
//                imageUrls,
//                product.getShortDescription(),
//                ProductEditorDataDTO.fromEntity(product.getEditorData()),
//                product.getFeatures().stream().map(ProductFeatureDTO::fromEntity).collect(Collectors.toList()),
//                ProductTechDetailsDTO.fromProduct(product),
//                product.getRating(),
//                product.getReviewCount(),
//                product.getCreatedAt()
//        );
//    }
//}

package com.ysa.api.dto.response;

import com.ysa.api.model.Product;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

public record ProductResponseDTO(
        Long id,
        String title,
        String version,
        String category,
        BigDecimal price,
        BigDecimal discount_price,

        // Burası TechSummaryDTO listesi döndürecek
        List<TechSummaryDTO> tech,

        List<String> images,
        String short_description,
        ProductEditorDataDTO editor_description,
        List<ProductFeatureDTO> features_list,
        ProductTechDetailsDTO tech_details,
        Double rating,
        Integer reviews,
        Instant created_at
) {
    // --- GÜNCELLENEN İÇ DTO ---
    public record TechSummaryDTO(
            Long id,      // YENİ: ID eklendi
            String name,
            String icon
    ) {}

    public static ProductResponseDTO fromEntity(Product product) {
        List<String> imageUrls = product.getImages().stream()
                .map(img -> img.getImageUrl())
                .collect(Collectors.toList());

        // --- GÜNCELLENEN MAPPER ---
        List<TechSummaryDTO> techList = product.getTechStack().stream()
                .map(t -> new TechSummaryDTO(
                        t.getId(),   // ID'yi buradan alıyoruz
                        t.getName(),
                        t.getIcon()
                ))
                .collect(Collectors.toList());

        String categoryName = product.getCategory() != null ? product.getCategory().getName() : "Uncategorized";

        return new ProductResponseDTO(
                product.getId(),
                product.getTitle(),
                product.getVersion(),
                categoryName,
                product.getPrice(),
                product.getDiscountPrice(),
                techList, // Güncel listeyi veriyoruz
                imageUrls,
                product.getShortDescription(),
                ProductEditorDataDTO.fromEntity(product.getEditorData()),
                product.getFeatures().stream().map(ProductFeatureDTO::fromEntity).collect(Collectors.toList()),
                ProductTechDetailsDTO.fromProduct(product),
                product.getRating(),
                product.getReviewCount(),
                product.getCreatedAt()
        );
    }
}