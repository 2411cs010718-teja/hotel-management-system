package com.hotel.hms.dto;

public class RoomTypeDTO {
    private Long id;
    private String name;
    private Double basePrice;
    private Integer capacity;
    private Integer maxChildren;
    private String description;

    public RoomTypeDTO() {}

    public RoomTypeDTO(Long id, String name, Double basePrice, Integer capacity, Integer maxChildren, String description) {
        this.id = id;
        this.name = name;
        this.basePrice = basePrice;
        this.capacity = capacity;
        this.maxChildren = maxChildren;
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

    public static RoomTypeDTOBuilder builder() {
        return new RoomTypeDTOBuilder();
    }

    public static class RoomTypeDTOBuilder {
        private Long id;
        private String name;
        private Double basePrice;
        private Integer capacity;
        private Integer maxChildren;
        private String description;

        RoomTypeDTOBuilder() {}

        public RoomTypeDTOBuilder id(Long id) { this.id = id; return this; }
        public RoomTypeDTOBuilder name(String name) { this.name = name; return this; }
        public RoomTypeDTOBuilder basePrice(Double basePrice) { this.basePrice = basePrice; return this; }
        public RoomTypeDTOBuilder capacity(Integer capacity) { this.capacity = capacity; return this; }
        public RoomTypeDTOBuilder maxChildren(Integer maxChildren) { this.maxChildren = maxChildren; return this; }
        public RoomTypeDTOBuilder description(String description) { this.description = description; return this; }

        public RoomTypeDTO build() {
            return new RoomTypeDTO(id, name, basePrice, capacity, maxChildren, description);
        }
    }
}
