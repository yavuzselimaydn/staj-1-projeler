package com.ysa.api.repository;

import com.ysa.api.model.User;
import com.ysa.api.model.enums.UserProvider;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Metot adından SQL sorgusu türetme (Derived Query Methods)
    Optional<User> findByEmail(String email);
    Optional<User> findByUsername(String username);
    Optional<User> findByUsernameOrEmail(String username, String email);
    Optional<User> findByProviderAndProviderId(UserProvider provider, String providerId);
}