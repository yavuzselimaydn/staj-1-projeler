package com.ysa.api.dto.response;

import com.ysa.api.model.Blog;

public record BlogListResponseDTO(
        Long id,
        String title,
        String category,
        String username,
        String date,
        String short_desc
) {
    public static BlogListResponseDTO fromEntity(Blog blog) {
        return new BlogListResponseDTO(
                blog.getId(),
                blog.getTitle(),
                blog.getCategory().getDisplayName(),
                blog.getAuthor(),
                blog.getDisplayDate(),
                blog.getShortDesc()
        );
    }
}