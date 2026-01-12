package com.ysa.api.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ysa.api.dto.request.CreateBlogRequestDTO;
import com.ysa.api.dto.response.BlogDetailResponseDTO;
import com.ysa.api.dto.response.BlogListResponseDTO;
import com.ysa.api.exception.BadRequestException;
import com.ysa.api.exception.ResourceNotFoundException;
import com.ysa.api.model.Blog;
import com.ysa.api.repository.BlogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class BlogService {

    private final BlogRepository blogRepository;
    private final ObjectMapper objectMapper;

    @Transactional(readOnly = true)
    public List<BlogListResponseDTO> getAllBlogs() {
        return blogRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(BlogListResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public BlogDetailResponseDTO getBlogById(Long id) {
        Blog blog = blogRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog bulunamadı ID: " + id));

        return mapToDetailDTO(blog);
    }

    @Transactional
    public void createBlog(CreateBlogRequestDTO request) {
        log.info("Yeni blog yazısı oluşturuluyor. Başlık: {}, Yazar: {}", request.title(), request.username());

        Blog blog = new Blog();
        updateBlogFromRequest(blog, request);
        blogRepository.save(blog);

        log.info("Blog başarıyla kaydedildi. ID: {}", blog.getId());
    }

    @Transactional
    public void updateBlog(Long id, CreateBlogRequestDTO request) {

        log.info("Blog güncelleme isteği alındı. ID: {}", id);

        Blog blog = blogRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog bulunamadı ID: " + id));

        updateBlogFromRequest(blog, request);
        blogRepository.save(blog);

        log.info("Blog güncellendi. ID: {}", id);
    }

    @Transactional
    public void deleteBlog(Long id) {
        log.warn("Blog silme işlemi tetiklendi! ID: {}", id);

        if (!blogRepository.existsById(id)) {
            throw new ResourceNotFoundException("Blog bulunamadı ID: " + id);
        }
        blogRepository.deleteById(id);

        log.info("Blog başarıyla silindi. ID: {}", id);
    }

    private void updateBlogFromRequest(Blog blog, CreateBlogRequestDTO request) {
        blog.setTitle(request.title());
        blog.setCategory(request.category());
        blog.setAuthor(request.username());
        blog.setDisplayDate(request.date());
        blog.setShortDesc(request.short_desc());
        blog.setReadTime(request.readTime());
        blog.setIntro(request.intro());

        try {
            blog.setSectionsJson(objectMapper.writeValueAsString(request.sections()));
            blog.setKeyBenefitsJson(objectMapper.writeValueAsString(request.keyBenefits()));
        } catch (JsonProcessingException e) {
            log.error("Blog içeriği JSON formatına çevrilirken hata oluştu. Başlık: {}", request.title(), e);
            throw new BadRequestException("Blog içeriği JSON formatına çevrilemedi.");
        }
    }

    private BlogDetailResponseDTO mapToDetailDTO(Blog blog) {
        List<BlogDetailResponseDTO.SectionDTO> sections;
        List<BlogDetailResponseDTO.KeyBenefitDTO> benefits;

        try {
            if (blog.getSectionsJson() != null) {
                sections = objectMapper.readValue(blog.getSectionsJson(), new TypeReference<>() {});
            } else {
                sections = Collections.emptyList();
            }

            if (blog.getKeyBenefitsJson() != null) {
                benefits = objectMapper.readValue(blog.getKeyBenefitsJson(), new TypeReference<>() {});
            } else {
                benefits = Collections.emptyList();
            }

        } catch (JsonProcessingException e) {
            log.error("Blog verisi okunurken JSON hatası oluştu. ID: {}", blog.getId(), e);
            throw new RuntimeException("Blog verisi okunurken hata oluştu.", e);
        }

        return new BlogDetailResponseDTO(
                blog.getId(),
                blog.getTitle(),
                blog.getCategory().getDisplayName(),
                blog.getDisplayDate(),
                blog.getReadTime(),
                blog.getAuthor(),
                blog.getIntro(),
                blog.getShortDesc(),
                sections,
                benefits
        );
    }
}