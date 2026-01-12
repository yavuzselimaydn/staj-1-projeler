package com.ysa.api.dto.response;

import com.ysa.api.dto.documentation.DocPageDTO;
import com.ysa.api.dto.documentation.DocSectionDTO;
import java.util.List;
import java.util.Map;

public record DocumentationResponseDTO(
        String productName,
        String version,
        List<DocSectionDTO> sections,
        Map<String, DocPageDTO> pages
) {}