package com.hotel.hms.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reviews")
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id", nullable = false)
    private Room room;

    @Column(nullable = false)
    private Integer rating; // 1 to 5

    @Column(columnDefinition = "TEXT")
    private String comment;

    @Column(name = "review_date", nullable = false)
    private LocalDateTime reviewDate = LocalDateTime.now();

    public Review() {}

    public Review(Long id, Customer customer, Room room, Integer rating, String comment, LocalDateTime reviewDate) {
        this.id = id;
        this.customer = customer;
        this.room = room;
        this.rating = rating;
        this.comment = comment;
        this.reviewDate = reviewDate != null ? reviewDate : LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }

    public Room getRoom() { return room; }
    public void setRoom(Room room) { this.room = room; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }

    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }

    public LocalDateTime getReviewDate() { return reviewDate; }
    public void setReviewDate(LocalDateTime reviewDate) { this.reviewDate = reviewDate; }

    public static ReviewBuilder builder() {
        return new ReviewBuilder();
    }

    public static class ReviewBuilder {
        private Long id;
        private Customer customer;
        private Room room;
        private Integer rating;
        private String comment;
        private LocalDateTime reviewDate;

        ReviewBuilder() {}

        public ReviewBuilder id(Long id) { this.id = id; return this; }
        public ReviewBuilder customer(Customer customer) { this.customer = customer; return this; }
        public ReviewBuilder room(Room room) { this.room = room; return this; }
        public ReviewBuilder rating(Integer rating) { this.rating = rating; return this; }
        public ReviewBuilder comment(String comment) { this.comment = comment; return this; }
        public ReviewBuilder reviewDate(LocalDateTime reviewDate) { this.reviewDate = reviewDate; return this; }

        public Review build() {
            return new Review(id, customer, room, rating, comment, reviewDate);
        }
    }
}
