package com.hotel.hms.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "booking_details")
public class BookingDetail {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "booking_id", nullable = false)
    @JsonIgnore
    private Booking booking;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "room_id", nullable = false)
    private Room room;

    @Column(name = "price_per_night", nullable = false)
    private Double pricePerNight;

    public BookingDetail() {}

    public BookingDetail(Long id, Booking booking, Room room, Double pricePerNight) {
        this.id = id;
        this.booking = booking;
        this.room = room;
        this.pricePerNight = pricePerNight;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Booking getBooking() { return booking; }
    public void setBooking(Booking booking) { this.booking = booking; }

    public Room getRoom() { return room; }
    public void setRoom(Room room) { this.room = room; }

    public Double getPricePerNight() { return pricePerNight; }
    public void setPricePerNight(Double pricePerNight) { this.pricePerNight = pricePerNight; }

    public static BookingDetailBuilder builder() {
        return new BookingDetailBuilder();
    }

    public static class BookingDetailBuilder {
        private Long id;
        private Booking booking;
        private Room room;
        private Double pricePerNight;

        BookingDetailBuilder() {}

        public BookingDetailBuilder id(Long id) { this.id = id; return this; }
        public BookingDetailBuilder booking(Booking booking) { this.booking = booking; return this; }
        public BookingDetailBuilder room(Room room) { this.room = room; return this; }
        public BookingDetailBuilder pricePerNight(Double pricePerNight) { this.pricePerNight = pricePerNight; return this; }

        public BookingDetail build() {
            return new BookingDetail(id, booking, room, pricePerNight);
        }
    }
}
