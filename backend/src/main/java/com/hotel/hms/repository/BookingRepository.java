package com.hotel.hms.repository;

import com.hotel.hms.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByCustomerId(Long customerId);
    List<Booking> findByStatus(String status);

    @Query("SELECT b FROM Booking b ORDER BY b.createdAt DESC")
    List<Booking> findRecentBookings();

    // Query for total revenue
    @Query("SELECT COALESCE(SUM(b.netAmount), 0.0) FROM Booking b WHERE b.status IN ('CONFIRMED', 'COMPLETED')")
    Double calculateTotalRevenue();

    // Query to count bookings in a date range
    @Query("SELECT COUNT(b) FROM Booking b WHERE b.checkInDate <= :endDate AND b.checkOutDate >= :startDate AND b.status != 'CANCELLED'")
    Long countBookingsOverlapping(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);

    // Revenue per month for the current year
    @Query("SELECT FUNCTION('MONTH', b.checkInDate) as month, SUM(b.netAmount) as revenue " +
           "FROM Booking b " +
           "WHERE FUNCTION('YEAR', b.checkInDate) = :year AND b.status IN ('CONFIRMED', 'COMPLETED') " +
           "GROUP BY FUNCTION('MONTH', b.checkInDate) " +
           "ORDER BY FUNCTION('MONTH', b.checkInDate)")
    List<Object[]> getMonthlyRevenueByYear(@Param("year") int year);

    // Count bookings grouped by status
    @Query("SELECT b.status, COUNT(b) FROM Booking b GROUP BY b.status")
    List<Object[]> getBookingCountByStatus();
}
