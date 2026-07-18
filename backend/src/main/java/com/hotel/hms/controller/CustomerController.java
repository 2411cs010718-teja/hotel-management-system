package com.hotel.hms.controller;

import com.hotel.hms.dto.CustomerDTO;
import com.hotel.hms.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = {"http://localhost:3000","http://localhost:5173"}, maxAge = 3600)
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    // Get current logged-in customer profile
    @GetMapping("/profile")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('RECEPTIONIST') or hasRole('ADMIN')")
    public ResponseEntity<CustomerDTO> getCustomerProfile(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(customerService.getCustomerByUsername(username));
    }

    // Update current logged-in customer profile
    @PutMapping("/profile")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('RECEPTIONIST') or hasRole('ADMIN')")
    public ResponseEntity<CustomerDTO> updateCustomerProfile(@Valid @RequestBody CustomerDTO customerDTO, Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(customerService.updateCustomerProfile(username, customerDTO));
    }

    // View all customers (Admin / Receptionist)
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECEPTIONIST')")
    public ResponseEntity<List<CustomerDTO>> getAllCustomers() {
        return ResponseEntity.ok(customerService.getAllCustomers());
    }
}

