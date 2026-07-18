package com.hotel.hms.model;

import jakarta.persistence.*;

@Entity
@Table(name = "gallery")
public class Gallery {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "room_id")
    private Room room;

    @Column(name = "image_url", nullable = false)
    private String imageUrl;

    @Column(length = 255)
    private String description;

    public Gallery() {}

    public Gallery(Long id, Room room, String imageUrl, String description) {
        this.id = id;
        this.room = room;
        this.imageUrl = imageUrl;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Room getRoom() { return room; }
    public void setRoom(Room room) { this.room = room; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public static GalleryBuilder builder() {
        return new GalleryBuilder();
    }

    public static class GalleryBuilder {
        private Long id;
        private Room room;
        private String imageUrl;
        private String description;

        GalleryBuilder() {}

        public GalleryBuilder id(Long id) { this.id = id; return this; }
        public GalleryBuilder room(Room room) { this.room = room; return this; }
        public GalleryBuilder imageUrl(String imageUrl) { this.imageUrl = imageUrl; return this; }
        public GalleryBuilder description(String description) { this.description = description; return this; }

        public Gallery build() {
            return new Gallery(id, room, imageUrl, description);
        }
    }
}
