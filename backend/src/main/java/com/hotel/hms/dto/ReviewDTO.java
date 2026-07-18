package com.hotel.hms.dto;

import java.time.LocalDateTime;

public class ReviewDTO {
    private Long id;
    private CustomerDTO customer;
    private Long roomId;
    private Integer rating;
    private String comment;
    private LocalDateTime reviewDate;

    public ReviewDTO() {}

    public ReviewDTO(Long id, CustomerDTO customer, Long roomId, Integer rating, String comment, LocalDateTime reviewDate) {
        this.id = id;
        this.customer = customer;
        this.roomId = roomId;
        this.rating = rating;
        this.comment = comment;
        this.reviewDate = reviewDate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public CustomerDTO getCustomer() { return customer; }
    public void setCustomer(CustomerDTO customer) { this.customer = customer; }

    public Long getRoomId() { return roomId; }
    public void setRoomId(Long roomId) { this.roomId = roomId; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }

    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }

    public LocalDateTime getReviewDate() { return reviewDate; }
    public void setReviewDate(LocalDateTime reviewDate) { this.reviewDate = reviewDate; }

    public static ReviewDTOBuilder builder() {
        return new ReviewDTOBuilder();
    }

    public static class ReviewDTOBuilder {
        private Long id;
        private CustomerDTO customer;
        private Long roomId;
        private Integer rating;
        private String comment;
        private LocalDateTime reviewDate;

        ReviewDTOBuilder() {}

        public ReviewDTOBuilder id(Long id) { this.id = id; return this; }
        public ReviewDTOBuilder customer(CustomerDTO customer) { this.customer = customer; return this; }
        public ReviewDTOBuilder roomId(Long roomId) { this.roomId = roomId; return this; }
        public ReviewDTOBuilder rating(Integer rating) { this.rating = rating; return this; }
        public ReviewDTOBuilder comment(String comment) { this.comment = comment; return this; }
        public ReviewDTOBuilder reviewDate(LocalDateTime reviewDate) { this.reviewDate = reviewDate; return this; }

        public ReviewDTO build() {
            return new ReviewDTO(id, customer, roomId, rating, comment, reviewDate);
        }
    }
}
