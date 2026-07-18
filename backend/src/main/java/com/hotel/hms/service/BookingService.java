package com.hotel.hms.service;

import com.hotel.hms.dto.BookingDTO;
import com.hotel.hms.dto.BookingRequest;
import com.hotel.hms.dto.CustomerDTO;
import com.hotel.hms.dto.RoomDTO;
import com.hotel.hms.dto.RoomTypeDTO;
import com.hotel.hms.dto.UserDTO;
import com.hotel.hms.exception.BadRequestException;
import com.hotel.hms.exception.ResourceNotFoundException;
import com.hotel.hms.model.*;
import com.hotel.hms.repository.*;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private ModelMapper modelMapper;

    public List<BookingDTO> getAllBookings() {
        return bookingRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public BookingDTO getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));
        return convertToDTO(booking);
    }

    public List<BookingDTO> getBookingsByCustomer(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer profile not found"));

        return bookingRepository.findByCustomerId(customer.getId()).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public BookingDTO createBooking(BookingRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer profile not found"));

        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new ResourceNotFoundException("Room not found: " + request.getRoomId()));

        if (!room.getStatus().equals("AVAILABLE")) {
            throw new BadRequestException("Room is currently not available for booking.");
        }

        // Check if room is already booked in the requested range
        List<Room> availableRooms = roomRepository.findAvailableRooms(request.getCheckInDate(), request.getCheckOutDate());
        boolean isRoomAvailable = availableRooms.stream().anyMatch(r -> r.getId().equals(room.getId()));
        if (!isRoomAvailable) {
            throw new BadRequestException("Room is already occupied during the selected dates.");
        }

        long daysBetween = ChronoUnit.DAYS.between(request.getCheckInDate(), request.getCheckOutDate());
        if (daysBetween <= 0) {
            throw new BadRequestException("Check-out date must be after check-in date");
        }

        int totalDays = (int) daysBetween;
        double basePrice = room.getRoomType().getBasePrice();
        double baseAmount = basePrice * totalDays;
        double discountAmount = baseAmount * (room.getDiscountPercent() / 100.0);
        double taxAmount = (baseAmount - discountAmount) * 0.15; // 15% Tax
        double netAmount = baseAmount - discountAmount + taxAmount;

        Booking booking = Booking.builder()
                .customer(customer)
                .checkInDate(request.getCheckInDate())
                .checkOutDate(request.getCheckOutDate())
                .guestsCount(request.getGuestsCount())
                .childrenCount(request.getChildrenCount())
                .totalDays(totalDays)
                .baseAmount(baseAmount)
                .taxAmount(taxAmount)
                .discountAmount(discountAmount)
                .netAmount(netAmount)
                .status("PENDING")
                .createdAt(LocalDateTime.now())
                .build();

        BookingDetail detail = BookingDetail.builder()
                .booking(booking)
                .room(room)
                .pricePerNight(basePrice)
                .build();

        booking.getBookingDetails().add(detail);
        Booking savedBooking = bookingRepository.save(booking);

        // Simulate payment process immediately
        String paymentStatus = request.getPaymentMethod().equalsIgnoreCase("CASH") ? "PENDING" : "SUCCESS";
        
        Payment payment = Payment.builder()
                .booking(savedBooking)
                .amount(netAmount)
                .paymentMethod(request.getPaymentMethod())
                .paymentStatus(paymentStatus)
                .transactionId("TXN_" + UUID.randomUUID().toString().replace("-", "").substring(0, 12).toUpperCase())
                .paymentDate(LocalDateTime.now())
                .build();

        paymentRepository.save(payment);

        if (paymentStatus.equals("SUCCESS")) {
            savedBooking.setStatus("CONFIRMED");
            room.setStatus("BOOKED");
            roomRepository.save(room);
            bookingRepository.save(savedBooking);
        }

        return convertToDTO(savedBooking);
    }

    @Transactional
    public BookingDTO updateBookingStatus(Long bookingId, String status) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        booking.setStatus(status.toUpperCase());

        if (status.equalsIgnoreCase("CANCELLED")) {
            // Free the rooms
            for (BookingDetail detail : booking.getBookingDetails()) {
                Room room = detail.getRoom();
                room.setStatus("AVAILABLE");
                roomRepository.save(room);
            }
            
            // Refund payment status update
            paymentRepository.findByBookingId(bookingId).ifPresent(payment -> {
                payment.setPaymentStatus("FAILED");
                paymentRepository.save(payment);
            });
        }

        Booking updatedBooking = bookingRepository.save(booking);
        return convertToDTO(updatedBooking);
    }

    @Transactional
    public BookingDTO checkIn(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (!booking.getStatus().equals("CONFIRMED")) {
            throw new BadRequestException("Only CONFIRMED bookings can be checked in.");
        }

        booking.setStatus("CONFIRMED"); // Keep confirmed, or introduce CHECKED_IN status if needed. 
        // We will keep CONFIRMED as checked in indicator or use room status BOOKED.
        for (BookingDetail detail : booking.getBookingDetails()) {
            Room room = detail.getRoom();
            room.setStatus("BOOKED");
            roomRepository.save(room);
        }

        Booking updatedBooking = bookingRepository.save(booking);
        return convertToDTO(updatedBooking);
    }

    @Transactional
    public BookingDTO checkOut(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        booking.setStatus("COMPLETED");

        for (BookingDetail detail : booking.getBookingDetails()) {
            Room room = detail.getRoom();
            room.setStatus("AVAILABLE");
            roomRepository.save(room);
        }

        // Complete payment if not cash
        paymentRepository.findByBookingId(bookingId).ifPresent(payment -> {
            payment.setPaymentStatus("SUCCESS");
            paymentRepository.save(payment);
        });

        Booking updatedBooking = bookingRepository.save(booking);
        return convertToDTO(updatedBooking);
    }

    // Convert entity to DTO helper
    private BookingDTO convertToDTO(Booking booking) {
        CustomerDTO customerDTO = modelMapper.map(booking.getCustomer(), CustomerDTO.class);
        customerDTO.setUser(modelMapper.map(booking.getCustomer().getUser(), UserDTO.class));

        List<BookingDTO.BookingDetailDTO> details = booking.getBookingDetails().stream()
                .map(d -> {
                    RoomDTO roomDTO = modelMapper.map(d.getRoom(), RoomDTO.class);
                    roomDTO.setRoomType(modelMapper.map(d.getRoom().getRoomType(), RoomTypeDTO.class));
                    return BookingDTO.BookingDetailDTO.builder()
                            .id(d.getId())
                            .room(roomDTO)
                            .pricePerNight(d.getPricePerNight())
                            .build();
                })
                .collect(Collectors.toList());

        return BookingDTO.builder()
                .id(booking.getId())
                .customer(customerDTO)
                .checkInDate(booking.getCheckInDate())
                .checkOutDate(booking.getCheckOutDate())
                .guestsCount(booking.getGuestsCount())
                .childrenCount(booking.getChildrenCount())
                .totalDays(booking.getTotalDays())
                .baseAmount(booking.getBaseAmount())
                .taxAmount(booking.getTaxAmount())
                .discountAmount(booking.getDiscountAmount())
                .netAmount(booking.getNetAmount())
                .status(booking.getStatus())
                .createdAt(booking.getCreatedAt())
                .bookingDetails(details)
                .build();
    }
}
