package com.hotel.hms.controller;

import com.hotel.hms.dto.ReviewDTO;
import com.hotel.hms.dto.ReviewRequest;
import com.hotel.hms.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000","http://localhost:5173"}, maxAge = 3600)
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @GetMapping("/public/reviews/room/{roomId}")
    public ResponseEntity<List<ReviewDTO>> getRoomReviews(@PathVariable Long roomId) {
        return ResponseEntity.ok(reviewService.getReviewsByRoom(roomId));
    }

    @PostMapping("/reviews")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<ReviewDTO> submitReview(@Valid @RequestBody ReviewRequest request, Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(reviewService.saveReview(request, username));
    }

    @GetMapping("/admin/reviews")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ReviewDTO>> getAllReviews() {
        return ResponseEntity.ok(reviewService.getAllReviews());
    }
}

