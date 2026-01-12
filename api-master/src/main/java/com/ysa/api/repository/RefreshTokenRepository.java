package com.ysa.api.repository;

import com.ysa.api.model.RefreshToken;
import com.ysa.api.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {

    // Token (string) değerine göre veritabanında arama yap
    Optional<RefreshToken> findByToken(String token);

    // Bir kullanıcının tüm token'larını sil (Tüm cihazlardan çıkış yap için)
    @Modifying // Veriyi değiştiren (silme/güncelleme) sorgular için bu notasyon gerekir
    int deleteByUser(User user);
}