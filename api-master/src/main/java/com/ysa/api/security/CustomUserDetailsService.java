package com.ysa.api.security;

import com.ysa.api.model.User;
import com.ysa.api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Override
    @Transactional
    public UserDetails loadUserByUsername(String usernameOrEmail) throws UsernameNotFoundException {
        // Hem kullanıcı adına hem de e-postaya göre arama yap
        User user = userRepository.findByUsernameOrEmail(usernameOrEmail, usernameOrEmail)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Kullanıcı bulunamadı: " + usernameOrEmail)
                );

        // Kullanıcının 'admin' olup olmadığını kontrol et ve rol ata
        List<GrantedAuthority> authorities;
        if (user.isAdmin()) {
            authorities = Collections.singletonList(new SimpleGrantedAuthority("ROLE_ADMIN"));
        } else {
            authorities = Collections.singletonList(new SimpleGrantedAuthority("ROLE_USER"));
        }

        // Bizim 'User' objemizi Spring Security'nin anladığı 'UserDetails' objesine çevir
        return new org.springframework.security.core.userdetails.User(
                user.getUsername(), // Spring Security için 'username' (bizimki email de olabilir)
                user.getPassword(), // Spring Security'nin karşılaştıracağı hash'lenmiş şifre
                authorities // Yetkiler (Admin mi, User mı?)
        );
    }
}