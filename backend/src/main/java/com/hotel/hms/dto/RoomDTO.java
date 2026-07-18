package com.hotel.hms.dto;

import java.util.Set;

public class RoomDTO {
    private Long id;
    private String roomNumber;
    private RoomTypeDTO roomType;
    private String status;
    private String description;
    private Double discountPercent;
    private Double averageRating;
    private Integer floor;
    private Set<AmenityDTO> amenities;

    public RoomDTO() {}

    public RoomDTO(Long id, String roomNumber, RoomTypeDTO roomType, String status, String description, Double discountPercent, Double averageRating, Integer floor, Set<AmenityDTO> amenities) {
        this.id = id;
        this.roomNumber = roomNumber;
        this.roomType = roomType;
        this.status = status;
        this.description = description;
        this.discountPercent = discountPercent;
        this.averageRating = averageRating;
        this.floor = floor;
        this.amenities = amenities;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getRoomNumber() { return roomNumber; }
    public void setRoomNumber(String roomNumber) { this.roomNumber = roomNumber; }

    public RoomTypeDTO getRoomType() { return roomType; }
    public void setRoomType(RoomTypeDTO roomType) { this.roomType = roomType; }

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

    public Set<AmenityDTO> getAmenities() { return amenities; }
    public void setAmenities(Set<AmenityDTO> amenities) { this.amenities = amenities; }

    public static RoomDTOBuilder builder() {
        return new RoomDTOBuilder();
    }

    public static class RoomDTOBuilder {
        private Long id;
        private String roomNumber;
        private RoomTypeDTO roomType;
        private String status;
        private String description;
        private Double discountPercent;
        private Double averageRating;
        private Integer floor;
        private Set<AmenityDTO> amenities;

        RoomDTOBuilder() {}

        public RoomDTOBuilder id(Long id) { this.id = id; return this; }
        public RoomDTOBuilder roomNumber(String roomNumber) { this.roomNumber = roomNumber; return this; }
        public RoomDTOBuilder roomType(RoomTypeDTO roomType) { this.roomType = roomType; return this; }
        public RoomDTOBuilder status(String status) { this.status = status; return this; }
        public RoomDTOBuilder description(String description) { this.description = description; return this; }
        public RoomDTOBuilder discountPercent(Double discountPercent) { this.discountPercent = discountPercent; return this; }
        public RoomDTOBuilder averageRating(Double averageRating) { this.averageRating = averageRating; return this; }
        public RoomDTOBuilder floor(Integer floor) { this.floor = floor; return this; }
        public RoomDTOBuilder amenities(Set<AmenityDTO> amenities) { this.amenities = amenities; return this; }

        public RoomDTO build() {
            return new RoomDTO(id, roomNumber, roomType, status, description, discountPercent, averageRating, floor, amenities);
        }
    }
}
