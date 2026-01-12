package com.ysa.api.repository;

import com.ysa.api.model.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {
    // Ileride okunmamis mesajlari getirmek istersen:
    // List<Contact> findByIsReadFalseOrderByCreatedAtDesc();
}