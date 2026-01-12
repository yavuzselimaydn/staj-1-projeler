package com.ysa.api.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.List;

public record CreateProductRequestDTO(
        @NotBlank(message = "Ürün adı boş olamaz")
        String title,

        @NotNull(message = "Kategori seçilmelidir")
        Long categoryId,

        @NotNull(message = "Fiyat boş olamaz")
        @DecimalMin(value = "0.01", message = "Fiyat 0'dan büyük olmalıdır")
        BigDecimal price,

        @DecimalMin(value = "0.00", message = "İndirimli fiyat negatif olamaz")
        BigDecimal discount_price,

        @NotBlank(message = "Versiyon boş olamaz.")
        String version,

        @NotBlank(message = "Kısa açıklama (Short desc) boş olamaz.")
        String short_description,

        @NotEmpty(message = "En az bir teknoloji seçmelisiniz")
        List<Long> techIds,

        @NotNull(message = "Editör verileri boş olamaz")
        @Valid
        ProductEditorDataRequestDTO editor_description,

        @NotEmpty(message = "Özellikler listesi boş olamaz")
        @Valid
        List<ProductFeatureRequestDTO> features_list,

        @NotNull(message = "Teknik detaylar boş olamaz")
        @Valid
        ProductTechDetailsRequestDTO tech_details,

        @NotNull(message = "Thumbnail index boş olamaz")
        @Min(value = 0, message = "thumbnailIndex 0'dan küçük olamaz")
        Integer thumbnailIndex
) {}