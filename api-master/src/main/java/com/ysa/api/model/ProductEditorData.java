package com.ysa.api.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "product_editor_data")
public class ProductEditorData {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String heading;

    @Column(columnDefinition = "TEXT")
    private String content;

    // Callout alanları (Objeyi düzleştirdik)
    private String calloutTitle;
    @Column(columnDefinition = "TEXT")
    private String calloutContent;
    private String calloutIcon;
    private String calloutColor;

    // Highlights listesi
    @ElementCollection
    @CollectionTable(name = "product_highlights", joinColumns = @JoinColumn(name = "editor_data_id"))
    @Column(name = "highlight_text")
    private List<String> highlights = new ArrayList<>();

    @OneToOne
    @JoinColumn(name = "product_id")
    private Product product;
}