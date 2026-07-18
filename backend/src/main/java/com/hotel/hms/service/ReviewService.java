package com.hotel.hms.service;

import com.hotel.hms.dto.CustomerDTO;
import com.hotel.hms.dto.ReviewDTO;
import com.hotel.hms.dto.ReviewRequest;
import com.hotel.hms.dto.UserDTO;
import com.hotel.hms.exception.ResourceNotFoundException;
import com.hotel.hms.model.Customer;
import com.hotel.hms.model.Review;
import com.hotel.hms.model.Room;
import com.hotel.hms.model.User;
import com.hotel.hms.repository.CustomerRepository;
import com.hotel.hms.repository.ReviewRepository;
import com.hotel.hms.repository.RoomRepository;
import com.hotel.hms.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    public List<ReviewDTO> getReviewsByRoom(Long roomId) {
        return reviewRepository.findByRoomId(roomId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ReviewDTO> getAllReviews() {
        return reviewRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public ReviewDTO saveReview(ReviewRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer profile not found"));

        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new ResourceNotFoundException("Room not found"));

        Review review = Review.builder()
                .customer(customer)
                .room(room)
                .rating(request.getRating())
                .comment(request.getComment())
                .reviewDate(LocalDateTime.now())
                .build();

        Review savedReview = reviewRepository.save(review);

        // Update average rating for the room
        Double averageRating = reviewRepository.getAverageRatingForRoom(room.getId());
        if (averageRating != null) {
            room.setAverageRating(Math.round(averageRating * 10.0) / 10.0); // round to 1 decimal place
            roomRepository.save(room);
        }

        return convertToDTO(savedReview);
    }

    private ReviewDTO convertToDTO(Review review) {
        CustomerDTO customerDTO = modelMapper.map(review.getCustomer(), CustomerDTO.class);
        customerDTO.setUser(modelMapper.map(review.getCustomer().getUser(), UserDTO.class));

        return ReviewDTO.builder()
                .id(review.getId())
                .customer(customerDTO)
                .roomId(review.getRoom().getId())
                .rating(review.getRating())
                .comment(review.getComment())
                .reviewDate(review.getReviewDate())
                .build();
    }
}
