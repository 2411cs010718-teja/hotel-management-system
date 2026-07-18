package com.hotel.hms.service;

import com.hotel.hms.dto.ContactMessageDTO;
import com.hotel.hms.model.ContactMessage;
import com.hotel.hms.repository.ContactMessageRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ContactService {

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @Autowired
    private ModelMapper modelMapper;

    public ContactMessageDTO saveMessage(ContactMessageDTO dto) {
        ContactMessage message = ContactMessage.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .subject(dto.getSubject())
                .message(dto.getMessage())
                .createdAt(LocalDateTime.now())
                .status("UNREAD")
                .build();
        ContactMessage saved = contactMessageRepository.save(message);
        return modelMapper.map(saved, ContactMessageDTO.class);
    }

    public List<ContactMessageDTO> getAllMessages() {
        return contactMessageRepository.findAll().stream()
                .map(m -> modelMapper.map(m, ContactMessageDTO.class))
                .collect(Collectors.toList());
    }

    public void markAsRead(Long id) {
        ContactMessage msg = contactMessageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Contact message not found"));
        msg.setStatus("READ");
        contactMessageRepository.save(msg);
    }
}
