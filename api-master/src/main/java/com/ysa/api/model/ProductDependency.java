package com.ysa.api.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "product_dependencies")
public class ProductDependency {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String ver; // "version" SQL'de keyword olabilir, "ver" daha güvenli
    private String description; // JSON'da "desc" olarak istedin, burada "description" tutalım

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id")
    private Product product;
}