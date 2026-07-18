package com.hotel.hms.model;

import jakarta.persistence.*;

@Entity
@Table(name = "room_types")
public class RoomType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 50)
    private String name;

    @Column(name = "base_price", nullable = false)
    private Double basePrice;

    @Column(nullable = false)
    private Integer capacity;

    @Column(name = "max_children")
    private Integer maxChildren = 0;

    @Column(columnDefinition = "TEXT")
    private String description;

    public RoomType() {}

    public RoomType(Long id, String name, Double basePrice, Integer capacity, Integer maxChildren, String description) {
        this.id = id;
        this.name = name;
        this.basePrice = basePrice;
        this.capacity = capacity;
        this.maxChildren = maxChildren != null ? maxChildren : 0;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Double getBasePrice() { return basePrice; }
    public void setBasePrice(Double basePrice) { this.basePrice = basePrice; }

    public Integer getCapacity() { return capacity; }
    public void setCapacity(Integer capacity) { this.capacity = capacity; }

    public Integer getMaxChildren() { return maxChildren; }
    public void setMaxChildren(Integer maxChildren) { this.maxChildren = maxChildren; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public static RoomTypeBuilder builder() {
        return new RoomTypeBuilder();
    }

    public static class RoomTypeBuilder {
        private Long id;
        private String name;
        private Double basePrice;
        private Integer capacity;
        private Integer maxChildren;
        private String description;

        RoomTypeBuilder() {}

        public RoomTypeBuilder id(Long id) { this.id = id; return this; }
        public RoomTypeBuilder name(String name) { this.name = name; return this; }
        public RoomTypeBuilder basePrice(Double basePrice) { this.basePrice = basePrice; return this; }
        public RoomTypeBuilder capacity(Integer capacity) { this.capacity = capacity; return this; }
        public RoomTypeBuilder maxChildren(Integer maxChildren) { this.maxChildren = maxChildren; return this; }
        public RoomTypeBuilder description(String description) { this.description = description; return this; }

        public RoomType build() {
            return new RoomType(id, name, basePrice, capacity, maxChildren, description);
        }
    }
}
