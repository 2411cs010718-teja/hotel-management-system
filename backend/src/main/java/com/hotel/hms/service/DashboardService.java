package com.hotel.hms.service;

import com.hotel.hms.dto.BookingDTO;
import com.hotel.hms.dto.CustomerDTO;
import com.hotel.hms.dto.DashboardStatsDTO;
import com.hotel.hms.dto.RoomDTO;
import com.hotel.hms.dto.RoomTypeDTO;
import com.hotel.hms.dto.UserDTO;
import com.hotel.hms.model.Booking;
import com.hotel.hms.model.Room;
import com.hotel.hms.repository.BookingRepository;
import com.hotel.hms.repository.CustomerRepository;
import com.hotel.hms.repository.RoomRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private RoomRepository roomRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private ModelMapper modelMapper;

    private static final String[] MONTH_NAMES = {
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    };

    public DashboardStatsDTO getDashboardStatistics() {
        Double totalRevenue = bookingRepository.calculateTotalRevenue();
        
        long totalRooms = roomRepository.count();
        long bookedRooms = roomRepository.findByStatus("BOOKED").size();
        double occupancyRate = totalRooms > 0 ? (double) bookedRooms / totalRooms * 100.0 : 0.0;
        
        long activeBookings = bookingRepository.findByStatus("CONFIRMED").size() + 
                              bookingRepository.findByStatus("PENDING").size();
        
        long customerCount = customerRepository.count();

        // Monthly revenue mapping
        int currentYear = LocalDate.now().getYear();
        List<Object[]> dbRevenue = bookingRepository.getMonthlyRevenueByYear(currentYear);
        Map<Integer, Double> revenueMap = new HashMap<>();
        for (int i = 1; i <= 12; i++) {
            revenueMap.put(i, 0.0);
        }
        for (Object[] row : dbRevenue) {
            Number monthVal = (Number) row[0];
            Number revVal = (Number) row[1];
            if (monthVal != null && revVal != null) {
                revenueMap.put(monthVal.intValue(), revVal.doubleValue());
            }
        }
        List<DashboardStatsDTO.MonthlyRevenueDTO> monthlyRevenue = new ArrayList<>();
        for (int i = 1; i <= 12; i++) {
            monthlyRevenue.add(DashboardStatsDTO.MonthlyRevenueDTO.builder()
                    .month(MONTH_NAMES[i - 1])
                    .revenue(revenueMap.get(i))
                    .build());
        }

        // Recent Bookings (Limit to 5)
        List<Booking> allBookings = bookingRepository.findRecentBookings();
        List<BookingDTO> recentBookings = allBookings.stream()
                .limit(5)
                .map(this::convertToBookingDTO)
                .collect(Collectors.toList());

        // Booking status counts
        List<Object[]> dbStatusCounts = bookingRepository.getBookingCountByStatus();
        List<DashboardStatsDTO.StatusCountDTO> statusCounts = dbStatusCounts.stream()
                .map(row -> DashboardStatsDTO.StatusCountDTO.builder()
                        .status((String) row[0])
                        .count((Long) row[1])
                        .build())
                .collect(Collectors.toList());

        return DashboardStatsDTO.builder()
                .totalRevenue(totalRevenue)
                .occupancyRate(Math.round(occupancyRate * 10.0) / 10.0)
                .activeBookings(activeBookings)
                .customerCount(customerCount)
                .monthlyRevenue(monthlyRevenue)
                .recentBookings(recentBookings)
                .statusCounts(statusCounts)
                .build();
    }

    // Convert booking to BookingDTO
    private BookingDTO convertToBookingDTO(Booking booking) {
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
