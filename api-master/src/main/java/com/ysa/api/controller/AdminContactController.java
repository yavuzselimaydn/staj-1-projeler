package com.ysa.api.controller;

import com.ysa.api.dto.response.ContactResponseDTO;
import com.ysa.api.dto.response.SuccessResponseDTO;
import com.ysa.api.service.ContactService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/contacts") // Sadece Adminler erişebilir
@RequiredArgsConstructor
public class AdminContactController {

    private final ContactService contactService;

    @GetMapping
    public ResponseEntity<SuccessResponseDTO<List<ContactResponseDTO>>> getAllMessages() {
        List<ContactResponseDTO> messages = contactService.getAllMessages();
        return new ResponseEntity<>(new SuccessResponseDTO<>(messages), HttpStatus.OK);
    }
}