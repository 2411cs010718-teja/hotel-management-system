package com.hotel.hms.controller;

import com.hotel.hms.dto.BookingDTO;
import com.hotel.hms.dto.BookingRequest;
import com.hotel.hms.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = {"http://localhost:3000","http://localhost:5173"}, maxAge = 3600)
public class BookingController {

    @Autowired
    private BookingService bookingService;

    // Create booking (Customer flow)
    @PostMapping
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('RECEPTIONIST') or hasRole('ADMIN')")
    public ResponseEntity<BookingDTO> createBooking(@Valid @RequestBody BookingRequest request, Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(bookingService.createBooking(request, username));
    }

    // Get booking by ID
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('RECEPTIONIST') or hasRole('ADMIN')")
    public ResponseEntity<BookingDTO> getBookingById(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.getBookingById(id));
    }

    // List all bookings (Receptionist / Admin)
    @GetMapping
    @PreAuthorize("hasRole('RECEPTIONIST') or hasRole('ADMIN')")
    public ResponseEntity<List<BookingDTO>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    // List personal history bookings (Customer)
    @GetMapping("/customer/history")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<List<BookingDTO>> getCustomerBookingHistory(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(bookingService.getBookingsByCustomer(username));
    }

    // Change booking status (Receptionist / Admin)
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('RECEPTIONIST') or hasRole('ADMIN')")
    public ResponseEntity<BookingDTO> updateBookingStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(bookingService.updateBookingStatus(id, status));
    }

    // Check-in (Receptionist / Admin)
    @PutMapping("/{id}/check-in")
    @PreAuthorize("hasRole('RECEPTIONIST') or hasRole('ADMIN')")
    public ResponseEntity<BookingDTO> checkInCustomer(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.checkIn(id));
    }

    // Check-out (Receptionist / Admin)
    @PutMapping("/{id}/check-out")
    @PreAuthorize("hasRole('RECEPTIONIST') or hasRole('ADMIN')")
    public ResponseEntity<BookingDTO> checkOutCustomer(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.checkOut(id));
    }

    // Cancel booking (Customer can cancel their own, Receptionist/Admin can cancel any)
    @PutMapping("/{id}/cancel")
    @PreAuthorize("hasRole('CUSTOMER') or hasRole('RECEPTIONIST') or hasRole('ADMIN')")
    public ResponseEntity<?> cancelBooking(@PathVariable Long id, Authentication authentication) {
        BookingDTO booking = bookingService.getBookingById(id);
        boolean isEmployee = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_RECEPTIONIST"));
        
        if (!isEmployee && !booking.getCustomer().getUser().getUsername().equals(authentication.getName())) {
            return ResponseEntity.status(403).body("Access Denied: You cannot cancel another user's booking.");
        }

        BookingDTO updatedBooking = bookingService.updateBookingStatus(id, "CANCELLED");
        return ResponseEntity.ok(updatedBooking);
    }
}

