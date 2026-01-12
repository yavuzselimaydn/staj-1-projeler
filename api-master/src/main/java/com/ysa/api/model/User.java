package com.ysa.api.model;

import com.ysa.api.model.enums.UserProvider;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "users", uniqueConstraints = {
        @UniqueConstraint(columnNames = "username"),
        @UniqueConstraint(columnNames = "email")
})
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String username;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING) // Veritabanına "LOCAL" veya "GOOGLE" olarak yazar
    @Column(nullable = false)
    private UserProvider provider;

    private String providerId; // Google'dan gelen ID (sadece Google ile giriş yapanlar için)

    @Column(nullable = false, columnDefinition = "boolean default false")
    private boolean isAdmin = false; // Varsayılan değer 'false'

    @CreationTimestamp // Kayıt anında otomatik doldurulur
    private Instant createdAt;

    @UpdateTimestamp // Güncelleme anında otomatik doldurulur
    private Instant updatedAt;

    // ----- İLİŞKİLER -----

    // Bir kullanıcının birden çok siparişi olabilir
    @OneToMany(mappedBy = "user")
    private List<Order> orders;

    // Bir kullanıcının birden çok refresh token'ı olabilir (farklı cihazlar)
    @OneToMany(
            mappedBy = "user",
            cascade = CascadeType.ALL, // User silinirse token'ları da sil
            orphanRemoval = true // Listeden token silinirse DB'den de sil
    )
    private List<RefreshToken> refreshTokens;
}