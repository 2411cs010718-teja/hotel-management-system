package com.hotel.hms.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "bookings")
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(name = "check_in_date", nullable = false)
    private LocalDate checkInDate;

    @Column(name = "check_out_date", nullable = false)
    private LocalDate checkOutDate;

    @Column(name = "guests_count", nullable = false)
    private Integer guestsCount;

    @Column(name = "children_count")
    private Integer childrenCount = 0;

    @Column(name = "total_days", nullable = false)
    private Integer totalDays;

    @Column(name = "base_amount", nullable = false)
    private Double baseAmount;

    @Column(name = "tax_amount", nullable = false)
    private Double taxAmount;

    @Column(name = "discount_amount", nullable = false)
    private Double discountAmount;

    @Column(name = "net_amount", nullable = false)
    private Double netAmount;

    @Column(nullable = false, length = 20)
    private String status = "PENDING"; // PENDING, CONFIRMED, CANCELLED, COMPLETED

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @OneToMany(mappedBy = "booking", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<BookingDetail> bookingDetails = new ArrayList<>();

    public Booking() {}

    public Booking(Long id, Customer customer, LocalDate checkInDate, LocalDate checkOutDate, Integer guestsCount, Integer childrenCount, Integer totalDays, Double baseAmount, Double taxAmount, Double discountAmount, Double netAmount, String status, LocalDateTime createdAt, List<BookingDetail> bookingDetails) {
        this.id = id;
        this.customer = customer;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.guestsCount = guestsCount;
        this.childrenCount = childrenCount != null ? childrenCount : 0;
        this.totalDays = totalDays;
        this.baseAmount = baseAmount;
        this.taxAmount = taxAmount;
        this.discountAmount = discountAmount;
        this.netAmount = netAmount;
        this.status = status != null ? status : "PENDING";
        this.createdAt = createdAt != null ? createdAt : LocalDateTime.now();
        this.bookingDetails = bookingDetails != null ? bookingDetails : new ArrayList<>();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }

    public LocalDate getCheckInDate() { return checkInDate; }
    public void setCheckInDate(LocalDate checkInDate) { this.checkInDate = checkInDate; }

    public LocalDate getCheckOutDate() { return checkOutDate; }
    public void setCheckOutDate(LocalDate checkOutDate) { this.checkOutDate = checkOutDate; }

    public Integer getGuestsCount() { return guestsCount; }
    public void setGuestsCount(Integer guestsCount) { this.guestsCount = guestsCount; }

    public Integer getChildrenCount() { return childrenCount; }
    public void setChildrenCount(Integer childrenCount) { this.childrenCount = childrenCount; }

    public Integer getTotalDays() { return totalDays; }
    public void setTotalDays(Integer totalDays) { this.totalDays = totalDays; }

    public Double getBaseAmount() { return baseAmount; }
    public void setBaseAmount(Double baseAmount) { this.baseAmount = baseAmount; }

    public Double getTaxAmount() { return taxAmount; }
    public void setTaxAmount(Double taxAmount) { this.taxAmount = taxAmount; }

    public Double getDiscountAmount() { return discountAmount; }
    public void setDiscountAmount(Double discountAmount) { this.discountAmount = discountAmount; }

    public Double getNetAmount() { return netAmount; }
    public void setNetAmount(Double netAmount) { this.netAmount = netAmount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public List<BookingDetail> getBookingDetails() { return bookingDetails; }
    public void setBookingDetails(List<BookingDetail> bookingDetails) { this.bookingDetails = bookingDetails; }

    public static BookingBuilder builder() {
        return new BookingBuilder();
    }

    public static class BookingBuilder {
        private Long id;
        private Customer customer;
        private LocalDate checkInDate;
        private LocalDate checkOutDate;
        private Integer guestsCount;
        private Integer childrenCount;
        private Integer totalDays;
        private Double baseAmount;
        private Double taxAmount;
        private Double discountAmount;
        private Double netAmount;
        private String status;
        private LocalDateTime createdAt;
        private List<BookingDetail> bookingDetails = new ArrayList<>();

        BookingBuilder() {}

        public BookingBuilder id(Long id) { this.id = id; return this; }
        public BookingBuilder customer(Customer customer) { this.customer = customer; return this; }
        public BookingBuilder checkInDate(LocalDate checkInDate) { this.checkInDate = checkInDate; return this; }
        public BookingBuilder checkOutDate(LocalDate checkOutDate) { this.checkOutDate = checkOutDate; return this; }
        public BookingBuilder guestsCount(Integer guestsCount) { this.guestsCount = guestsCount; return this; }
        public BookingBuilder childrenCount(Integer childrenCount) { this.childrenCount = childrenCount; return this; }
        public BookingBuilder totalDays(Integer totalDays) { this.totalDays = totalDays; return this; }
        public BookingBuilder baseAmount(Double baseAmount) { this.baseAmount = baseAmount; return this; }
        public BookingBuilder taxAmount(Double taxAmount) { this.taxAmount = taxAmount; return this; }
        public BookingBuilder discountAmount(Double discountAmount) { this.discountAmount = discountAmount; return this; }
        public BookingBuilder netAmount(Double netAmount) { this.netAmount = netAmount; return this; }
        public BookingBuilder status(String status) { this.status = status; return this; }
        public BookingBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public BookingBuilder bookingDetails(List<BookingDetail> bookingDetails) { this.bookingDetails = bookingDetails; return this; }

        public Booking build() {
            return new Booking(id, customer, checkInDate, checkOutDate, guestsCount, childrenCount, totalDays, baseAmount, taxAmount, discountAmount, netAmount, status, createdAt, bookingDetails);
        }
    }
}
