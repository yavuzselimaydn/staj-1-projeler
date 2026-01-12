package com.ysa.api.dto.request;

import com.ysa.api.dto.documentation.DocPageDTO;
import com.ysa.api.dto.documentation.DocSectionDTO;
import java.util.List;
import java.util.Map;

public record SaveDocumentationRequestDTO(
        String version,
        List<DocSectionDTO> sections,
        Map<String, DocPageDTO> pages
) {}