package com.hotel.hms.repository;

import com.hotel.hms.model.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    Optional<Room> findByRoomNumber(String roomNumber);

    @Query("SELECT r FROM Room r WHERE r.status = 'AVAILABLE' AND r.id NOT IN (" +
           "SELECT bd.room.id FROM BookingDetail bd " +
           "WHERE bd.booking.status != 'CANCELLED' " +
           "AND bd.booking.checkInDate < :checkOutDate " +
           "AND bd.booking.checkOutDate > :checkInDate" +
           ")")
    List<Room> findAvailableRooms(
        @Param("checkInDate") LocalDate checkInDate, 
        @Param("checkOutDate") LocalDate checkOutDate
    );

    @Query("SELECT r FROM Room r WHERE r.status = 'AVAILABLE' " +
           "AND r.roomType.id = :typeId " +
           "AND r.id NOT IN (" +
           "SELECT bd.room.id FROM BookingDetail bd " +
           "WHERE bd.booking.status != 'CANCELLED' " +
           "AND bd.booking.checkInDate < :checkOutDate " +
           "AND bd.booking.checkOutDate > :checkInDate" +
           ")")
    List<Room> findAvailableRoomsByType(
        @Param("checkInDate") LocalDate checkInDate, 
        @Param("checkOutDate") LocalDate checkOutDate,
        @Param("typeId") Long typeId
    );

    List<Room> findByStatus(String status);
}
