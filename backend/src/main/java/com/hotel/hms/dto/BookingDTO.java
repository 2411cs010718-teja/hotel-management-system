package com.hotel.hms.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class BookingDTO {
    private Long id;
    private CustomerDTO customer;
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
    private List<BookingDetailDTO> bookingDetails;

    public BookingDTO() {}

    public BookingDTO(Long id, CustomerDTO customer, LocalDate checkInDate, LocalDate checkOutDate, Integer guestsCount, Integer childrenCount, Integer totalDays, Double baseAmount, Double taxAmount, Double discountAmount, Double netAmount, String status, LocalDateTime createdAt, List<BookingDetailDTO> bookingDetails) {
        this.id = id;
        this.customer = customer;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.guestsCount = guestsCount;
        this.childrenCount = childrenCount;
        this.totalDays = totalDays;
        this.baseAmount = baseAmount;
        this.taxAmount = taxAmount;
        this.discountAmount = discountAmount;
        this.netAmount = netAmount;
        this.status = status;
        this.createdAt = createdAt;
        this.bookingDetails = bookingDetails;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public CustomerDTO getCustomer() { return customer; }
    public void setCustomer(CustomerDTO customer) { this.customer = customer; }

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

    public List<BookingDetailDTO> getBookingDetails() { return bookingDetails; }
    public void setBookingDetails(List<BookingDetailDTO> bookingDetails) { this.bookingDetails = bookingDetails; }

    public static BookingDTOBuilder builder() {
        return new BookingDTOBuilder();
    }

    public static class BookingDTOBuilder {
        private Long id;
        private CustomerDTO customer;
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
        private List<BookingDetailDTO> bookingDetails;

        BookingDTOBuilder() {}

        public BookingDTOBuilder id(Long id) { this.id = id; return this; }
        public BookingDTOBuilder customer(CustomerDTO customer) { this.customer = customer; return this; }
        public BookingDTOBuilder checkInDate(LocalDate checkInDate) { this.checkInDate = checkInDate; return this; }
        public BookingDTOBuilder checkOutDate(LocalDate checkOutDate) { this.checkOutDate = checkOutDate; return this; }
        public BookingDTOBuilder guestsCount(Integer guestsCount) { this.guestsCount = guestsCount; return this; }
        public BookingDTOBuilder childrenCount(Integer childrenCount) { this.childrenCount = childrenCount; return this; }
        public BookingDTOBuilder totalDays(Integer totalDays) { this.totalDays = totalDays; return this; }
        public BookingDTOBuilder baseAmount(Double baseAmount) { this.baseAmount = baseAmount; return this; }
        public BookingDTOBuilder taxAmount(Double taxAmount) { this.taxAmount = taxAmount; return this; }
        public BookingDTOBuilder discountAmount(Double discountAmount) { this.discountAmount = discountAmount; return this; }
        public BookingDTOBuilder netAmount(Double netAmount) { this.netAmount = netAmount; return this; }
        public BookingDTOBuilder status(String status) { this.status = status; return this; }
        public BookingDTOBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public BookingDTOBuilder bookingDetails(List<BookingDetailDTO> bookingDetails) { this.bookingDetails = bookingDetails; return this; }

        public BookingDTO build() {
            return new BookingDTO(id, customer, checkInDate, checkOutDate, guestsCount, childrenCount, totalDays, baseAmount, taxAmount, discountAmount, netAmount, status, createdAt, bookingDetails);
        }
    }

    public static class BookingDetailDTO {
        private Long id;
        private RoomDTO room;
        private Double pricePerNight;

        public BookingDetailDTO() {}

        public BookingDetailDTO(Long id, RoomDTO room, Double pricePerNight) {
            this.id = id;
            this.room = room;
            this.pricePerNight = pricePerNight;
        }

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }

        public RoomDTO getRoom() { return room; }
        public void setRoom(RoomDTO room) { this.room = room; }

        public Double getPricePerNight() { return pricePerNight; }
        public void setPricePerNight(Double pricePerNight) { this.pricePerNight = pricePerNight; }

        public static BookingDetailDTOBuilder builder() {
            return new BookingDetailDTOBuilder();
        }

        public static class BookingDetailDTOBuilder {
            private Long id;
            private RoomDTO room;
            private Double pricePerNight;

            BookingDetailDTOBuilder() {}

            public BookingDetailDTOBuilder id(Long id) { this.id = id; return this; }
            public BookingDetailDTOBuilder room(RoomDTO room) { this.room = room; return this; }
            public BookingDetailDTOBuilder pricePerNight(Double pricePerNight) { this.pricePerNight = pricePerNight; return this; }

            public BookingDetailDTO build() {
                return new BookingDetailDTO(id, room, pricePerNight);
            }
        }
    }
}
