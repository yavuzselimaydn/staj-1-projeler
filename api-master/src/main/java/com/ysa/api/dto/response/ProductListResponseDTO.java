//package com.ysa.api.dto.response;
//
//import com.ysa.api.model.Product;
//import com.ysa.api.model.Technology; // Import eklemeyi unutma
//import java.math.BigDecimal;
//import java.time.Instant;
//import java.util.List;
//import java.util.stream.Collectors;
//
//public record ProductListResponseDTO(
//        Long id,
//        String title,
//        String category,
//        BigDecimal price,
//        BigDecimal discount_price,
//        List<TechSummaryDTO> tech,
//        String image,
//        String description,
//        Double rating,
//        Integer reviews,
//        Instant created_at
//) {
//    public static ProductListResponseDTO fromEntity(Product product) {
//        String mainImage = product.getImages().stream()
//                .filter(img -> img.isThumbnail())
//                .findFirst()
//                .map(img -> img.getImageUrl())
//                .orElse(product.getImages().isEmpty() ? null : product.getImages().get(0).getImageUrl());
//
//        List<TechSummaryDTO> techList = product.getTechStack().stream()
//                .map(t -> new TechSummaryDTO(t.getName(), t.getIcon()))
//                .collect(Collectors.toList());
//
//        String categoryName = product.getCategory() != null ? product.getCategory().getName() : "Uncategorized";
//
//        return new ProductListResponseDTO(
//                product.getId(),
//                product.getTitle(),
//                categoryName,
//                product.getPrice(),
//                product.getDiscountPrice(),
//                techList,
//                mainImage,
//                product.getShortDescription(),
//                product.getRating(),
//                product.getReviewCount(),
//                product.getCreatedAt()
//        );
//    }
//
//    public record TechSummaryDTO(
//            String name,
//            String icon
//    ) {}
//}
//
package com.ysa.api.dto.response;

import com.ysa.api.model.Product;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

public record ProductListResponseDTO(
        Long id,
        String title,
        String category,
        BigDecimal price,
        BigDecimal discount_price,

        // String listesi yerine Obje listesi yapıyoruz
        List<TechSummaryDTO> tech,

        String image,
        String description,
        Double rating,
        Integer reviews,
        Instant created_at
) {
    // İç DTO'yu buraya da ekliyoruz (veya ortak bir dosyaya alabilirsin)
    public record TechSummaryDTO(Long id, String name, String icon) {}

    public static ProductListResponseDTO fromEntity(Product product) {
        String mainImage = product.getImages().stream()
                .filter(img -> img.isThumbnail())
                .findFirst()
                .map(img -> img.getImageUrl())
                .orElse(product.getImages().isEmpty() ? null : product.getImages().get(0).getImageUrl());

        // Mapper
        List<TechSummaryDTO> techList = product.getTechStack().stream()
                .map(t -> new TechSummaryDTO(t.getId(), t.getName(), t.getIcon()))
                .collect(Collectors.toList());

        String categoryName = product.getCategory() != null ? product.getCategory().getName() : "Uncategorized";

        return new ProductListResponseDTO(
                product.getId(),
                product.getTitle(),
                categoryName,
                product.getPrice(),
                product.getDiscountPrice(),
                techList, // Obje listesi
                mainImage,
                product.getShortDescription(),
                product.getRating(),
                product.getReviewCount(),
                product.getCreatedAt()
        );
    }
}