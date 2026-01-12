package com.ysa.api.service;

import com.ysa.api.dto.request.CreateCategoryDTO;
import com.ysa.api.dto.request.CreateTechDTO;
import com.ysa.api.dto.response.CategoryResponseDTO;
import com.ysa.api.exception.BadRequestException;
import com.ysa.api.exception.ResourceNotFoundException;
import com.ysa.api.model.Category;
import com.ysa.api.model.Technology;
import com.ysa.api.repository.CategoryRepository;
import com.ysa.api.repository.TechnologyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MetadataService {

    private final CategoryRepository categoryRepository;
    private final TechnologyRepository technologyRepository;

    @Transactional(readOnly = true)
    public List<CategoryResponseDTO> getAllCategories() {
        return categoryRepository.findAll().stream()
                .map(category -> new CategoryResponseDTO(
                        category.getId(),
                        category.getName(),
                        category.getIcon()
                ))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<Technology> getAllTechnologies() {
        return technologyRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Technology> getTechnologiesByCategory(Long categoryId) {
        return technologyRepository.findByCategories_Id(categoryId);
    }

    @Transactional
    public List<CategoryResponseDTO> createCategories(List<CreateCategoryDTO> requests) {
        List<Category> savedCategories = new java.util.ArrayList<>();

        for (CreateCategoryDTO request : requests) {
            if (categoryRepository.existsByName(request.name())) {
                throw new BadRequestException("Bu isimde bir kategori zaten mevcut: " + request.name());
            }

            Category category = new Category();
            category.setName(request.name());
            category.setIcon(request.icon());

            if (request.technologyIds() != null && !request.technologyIds().isEmpty()) {
                List<Technology> techs = technologyRepository.findAllById(request.technologyIds());
                category.setTechnologies(new HashSet<>(techs));
            }

            savedCategories.add(categoryRepository.save(category));
        }

        // Entity Listesini DTO Listesine Çeviriyoruz
        return savedCategories.stream()
                .map(cat -> new CategoryResponseDTO(
                        cat.getId(),
                        cat.getName(),
                        cat.getIcon()
                ))
                .collect(Collectors.toList());
    }

    @Transactional
    public Category updateCategory(Long id, CreateCategoryDTO request) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Kategori bulunamadı ID: " + id));

        // Eğer isim değişiyorsa ve yeni isim zaten başkasında varsa hata ver
        if (!category.getName().equals(request.name()) && categoryRepository.existsByName(request.name())) {
            throw new BadRequestException("Bu isimde bir kategori zaten mevcut: " + request.name());
        }

        category.setName(request.name());
        category.setIcon(request.icon()); // YENİ

        if (request.technologyIds() != null) {
            List<Technology> techs = technologyRepository.findAllById(request.technologyIds());
            category.setTechnologies(new HashSet<>(techs));
        } else {
            category.getTechnologies().clear();
        }

        return categoryRepository.save(category);
    }

    @Transactional
    public void deleteCategory(Long id) {
        if (!categoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Silinecek kategori bulunamadı ID: " + id);
        }
        categoryRepository.deleteById(id);
    }

    @Transactional
    public List<Technology> createTechnologies(List<CreateTechDTO> requests) {
        List<Technology> savedTechnologies = new java.util.ArrayList<>();

        for (CreateTechDTO request : requests) {
            // 1. KONTROL: İsim çakışması
            if (technologyRepository.existsByName(request.name())) {
                throw new BadRequestException("Bu isimde bir teknoloji zaten mevcut: " + request.name());
            }

            // 2. KONTROL: Kategori ID'leri geçerli mi? (YENİ EKLENEN KISIM)
            if (request.categoryIds() != null && !request.categoryIds().isEmpty()) {
                List<Category> cats = categoryRepository.findAllById(request.categoryIds());

                // Eğer veritabanından dönen kategori sayısı, istenen sayıdan azsa,
                // demek ki bazı ID'ler veritabanında yok.
                if (cats.size() != request.categoryIds().size()) {
                    // Hangi ID'lerin eksik olduğunu bulup kullanıcıya söyleyebiliriz
                    // ya da direkt genel bir hata verebiliriz.
                    throw new ResourceNotFoundException("Verilen Kategori ID'lerinden bazıları bulunamadı. Lütfen kontrol edin.");
                }

                // 3. Teknolojiyi Oluştur ve Kaydet
                Technology tech = new Technology();
                tech.setName(request.name());
                tech.setIcon(request.icon());
                tech = technologyRepository.save(tech); // ID oluşsun

                // 4. İlişkileri Kur
                for (Category cat : cats) {
                    cat.getTechnologies().add(tech);
                    categoryRepository.save(cat);
                }
                savedTechnologies.add(tech);

            } else {
                // Kategori ID'si yoksa sadece teknolojiyi oluştur (Bağlantısız)
                Technology tech = new Technology();
                tech.setName(request.name());
                savedTechnologies.add(technologyRepository.save(tech));
            }
        }

        return savedTechnologies;
    }

    @Transactional
    public Technology updateTechnology(Long id, CreateTechDTO request) {
        Technology tech = technologyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Teknoloji bulunamadı ID: " + id));

        // Eğer isim değişiyorsa ve yeni isim zaten varsa hata ver
        if (!tech.getName().equals(request.name()) && technologyRepository.existsByName(request.name())) {
            throw new BadRequestException("Bu isimde bir teknoloji zaten mevcut: " + request.name());
        }

        tech.setName(request.name());
        tech.setIcon(request.icon());

        if (request.categoryIds() != null) {
            List<Category> allCats = categoryRepository.findAll();
            for (Category c : allCats) {
                if (c.getTechnologies().contains(tech)) {
                    c.getTechnologies().remove(tech);
                    categoryRepository.save(c);
                }
            }

            List<Category> newCats = categoryRepository.findAllById(request.categoryIds());
            for (Category c : newCats) {
                c.getTechnologies().add(tech);
                categoryRepository.save(c);
            }
        }

        return technologyRepository.save(tech);
    }

    @Transactional
    public void deleteTechnology(Long id) {
        if (!technologyRepository.existsById(id)) {
            throw new ResourceNotFoundException("Silinecek teknoloji bulunamadı ID: " + id);
        }
        technologyRepository.deleteById(id);
    }
}