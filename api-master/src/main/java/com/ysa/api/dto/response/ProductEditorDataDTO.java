package com.ysa.api.dto.response;

import com.ysa.api.model.ProductEditorData;
import java.util.List;

public record ProductEditorDataDTO(
        String heading,
        String content,
        List<String> highlights,
        CalloutDTO callout // İç içe obje
) {
    // Callout verisi için minik bir iç record (Inner Record)
    public record CalloutDTO(
            String title,
            String content,
            String icon,
            String color
    ) {}

    public static ProductEditorDataDTO fromEntity(ProductEditorData data) {
        if (data == null) return null;

        return new ProductEditorDataDTO(
                data.getHeading(),
                data.getContent(),
                data.getHighlights(), // JPA ElementCollection listesi
                new CalloutDTO(
                        data.getCalloutTitle(),
                        data.getCalloutContent(),
                        data.getCalloutIcon(),
                        data.getCalloutColor()
                )
        );
    }
}