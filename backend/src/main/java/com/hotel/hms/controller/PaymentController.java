package com.hotel.hms.controller;

import com.hotel.hms.dto.PaymentDTO;
import com.hotel.hms.model.Payment;
import com.hotel.hms.repository.PaymentRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/payments")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = {"http://localhost:3000","http://localhost:5173"}, maxAge = 3600)
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private ModelMapper modelMapper;

    @GetMapping
    public ResponseEntity<List<PaymentDTO>> getAllPayments() {
        List<PaymentDTO> payments = paymentRepository.findAll().stream()
                .map(p -> {
                    PaymentDTO dto = modelMapper.map(p, PaymentDTO.class);
                    dto.setBookingId(p.getBooking().getId());
                    return dto;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(payments);
    }
}
