package com.ysa.api.service;

import com.ysa.api.dto.request.ContactRequestDTO;
import com.ysa.api.dto.response.ContactResponseDTO;
import com.ysa.api.model.Contact;
import com.ysa.api.repository.ContactRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRepository contactRepository;

    @Transactional
    public void saveContactMessage(ContactRequestDTO request, String ipAddress) {
        Contact contact = new Contact();
        contact.setFirstName(request.first_name());
        contact.setLastName(request.last_name());
        contact.setEmail(request.email());
        contact.setMessage(request.message());
        contact.setIpAddress(ipAddress);

        contactRepository.save(contact);
    }

    @Transactional(readOnly = true)
    public List<ContactResponseDTO> getAllMessages() {
        return contactRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
                .stream()
                .map(ContactResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }
}