package com.hotel.hms.model;

import jakarta.persistence.*;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "rooms")
public class Room {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "room_number", unique = true, nullable = false, length = 20)
    private String roomNumber;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "room_type_id", nullable = false)
    private RoomType roomType;

    @Column(nullable = false, length = 20)
    private String status = "AVAILABLE"; // AVAILABLE, BOOKED, MAINTENANCE

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "discount_percent")
    private Double discountPercent = 0.0;

    @Column(name = "average_rating")
    private Double averageRating = 0.0;

    private Integer floor = 1;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "room_amenities",
        joinColumns = @JoinColumn(name = "room_id"),
        inverseJoinColumns = @JoinColumn(name = "amenity_id")
    )
    private Set<Amenity> amenities = new HashSet<>();

    public Room() {}

    public Room(Long id, String roomNumber, RoomType roomType, String status, String description, Double discountPercent, Double averageRating, Integer floor, Set<Amenity> amenities) {
        this.id = id;
        this.roomNumber = roomNumber;
        this.roomType = roomType;
        this.status = status != null ? status : "AVAILABLE";
        this.description = description;
        this.discountPercent = discountPercent != null ? discountPercent : 0.0;
        this.averageRating = averageRating != null ? averageRating : 0.0;
        this.floor = floor != null ? floor : 1;
        this.amenities = amenities != null ? amenities : new HashSet<>();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getRoomNumber() { return roomNumber; }
    public void setRoomNumber(String roomNumber) { this.roomNumber = roomNumber; }

    public RoomType getRoomType() { return roomType; }
    public void setRoomType(RoomType roomType) { this.roomType = roomType; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Double getDiscountPercent() { return discountPercent; }
    public void setDiscountPercent(Double discountPercent) { this.discountPercent = discountPercent; }

    public Double getAverageRating() { return averageRating; }
    public void setAverageRating(Double averageRating) { this.averageRating = averageRating; }

    public Integer getFloor() { return floor; }
    public void setFloor(Integer floor) { this.floor = floor; }

    public Set<Amenity> getAmenities() { return amenities; }
    public void setAmenities(Set<Amenity> amenities) { this.amenities = amenities; }

    public static RoomBuilder builder() {
        return new RoomBuilder();
    }

    public static class RoomBuilder {
        private Long id;
        private String roomNumber;
        private RoomType roomType;
        private String status;
        private String description;
        private Double discountPercent;
        private Double averageRating;
        private Integer floor;
        private Set<Amenity> amenities = new HashSet<>();

        RoomBuilder() {}

        public RoomBuilder id(Long id) { this.id = id; return this; }
        public RoomBuilder roomNumber(String roomNumber) { this.roomNumber = roomNumber; return this; }
        public RoomBuilder roomType(RoomType roomType) { this.roomType = roomType; return this; }
        public RoomBuilder status(String status) { this.status = status; return this; }
        public RoomBuilder description(String description) { this.description = description; return this; }
        public RoomBuilder discountPercent(Double discountPercent) { this.discountPercent = discountPercent; return this; }
        public RoomBuilder averageRating(Double averageRating) { this.averageRating = averageRating; return this; }
        public RoomBuilder floor(Integer floor) { this.floor = floor; return this; }
        public RoomBuilder amenities(Set<Amenity> amenities) { this.amenities = amenities; return this; }

        public Room build() {
            return new Room(id, roomNumber, roomType, status, description, discountPercent, averageRating, floor, amenities);
        }
    }
}
