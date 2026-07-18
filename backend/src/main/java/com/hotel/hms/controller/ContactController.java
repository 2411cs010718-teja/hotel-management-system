package com.hotel.hms.controller;

import com.hotel.hms.dto.ContactMessageDTO;
import com.hotel.hms.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000","http://localhost:5173"}, maxAge = 3600)
public class ContactController {

    @Autowired
    private ContactService contactService;

    @PostMapping("/public/contact")
    public ResponseEntity<ContactMessageDTO> createContactMessage(@Valid @RequestBody ContactMessageDTO dto) {
        return ResponseEntity.ok(contactService.saveMessage(dto));
    }

    @GetMapping("/admin/contact")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ContactMessageDTO>> getAllContactMessages() {
        return ResponseEntity.ok(contactService.getAllMessages());
    }

    @PutMapping("/admin/contact/{id}/read")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> markMessageAsRead(@PathVariable Long id) {
        contactService.markAsRead(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Message marked as read");
        return ResponseEntity.ok(response);
    }
}
