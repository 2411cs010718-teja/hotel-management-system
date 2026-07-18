package com.hotel.hms.dto;

public class AmenityDTO {
    private Long id;
    private String name;
    private String iconName;

    public AmenityDTO() {}

    public AmenityDTO(Long id, String name, String iconName) {
        this.id = id;
        this.name = name;
        this.iconName = iconName;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getIconName() { return iconName; }
    public void setIconName(String iconName) { this.iconName = iconName; }

    public static AmenityDTOBuilder builder() {
        return new AmenityDTOBuilder();
    }

    public static class AmenityDTOBuilder {
        private Long id;
        private String name;
        private String iconName;

        AmenityDTOBuilder() {}

        public AmenityDTOBuilder id(Long id) { this.id = id; return this; }
        public AmenityDTOBuilder name(String name) { this.name = name; return this; }
        public AmenityDTOBuilder iconName(String iconName) { this.iconName = iconName; return this; }

        public AmenityDTO build() {
            return new AmenityDTO(id, name, iconName);
        }
    }
}
