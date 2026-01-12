package com.ysa.api.model;

import com.ysa.api.model.enums.BlogCategory;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;

@Getter
@Setter
@Entity
@Table(name = "blogs")
public class Blog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BlogCategory category;

    @Column(nullable = false)
    private String author; // "Yavuz", "FinStack Team" vb.

    @Column(columnDefinition = "TEXT")
    private String shortDesc; // Liste görünümü için

    @Column(columnDefinition = "TEXT")
    private String intro; // Detay sayfası girişi

    private String readTime; // "5 min"

    // Karmaşık JSON verilerini String olarak saklıyoruz
    @Column(columnDefinition = "TEXT")
    private String sectionsJson;

    @Column(columnDefinition = "TEXT")
    private String keyBenefitsJson;

    @CreationTimestamp
    private Instant createdAt; // DB kayıt tarihi (Sıralama için)

    // Kullanıcıya göstereceğimiz özel tarih (Manuel girilebilir veya otomatik)
    private String displayDate; // "Oct 12, 2023"

    @UpdateTimestamp
    private Instant updatedAt;
}