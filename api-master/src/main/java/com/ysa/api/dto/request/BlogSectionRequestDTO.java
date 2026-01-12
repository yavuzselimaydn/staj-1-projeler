package com.ysa.api.dto.request;

import java.util.List;

public record BlogSectionRequestDTO(
        String id,
        String heading,
        String type, // "quote" vs.
        String text, // Quote ise metin
        List<String> paragraphs, // Tutorial için
        List<String> bullets     // Changelog için
) {}