package com.hotel.hms.dto;

import java.time.LocalDateTime;

public class ContactMessageDTO {
    private Long id;
    private String name;
    private String email;
    private String subject;
    private String message;
    private LocalDateTime createdAt;
    private String status;

    public ContactMessageDTO() {}

    public ContactMessageDTO(Long id, String name, String email, String subject, String message, LocalDateTime createdAt, String status) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.subject = subject;
        this.message = message;
        this.createdAt = createdAt;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public static ContactMessageDTOBuilder builder() {
        return new ContactMessageDTOBuilder();
    }

    public static class ContactMessageDTOBuilder {
        private Long id;
        private String name;
        private String email;
        private String subject;
        private String message;
        private LocalDateTime createdAt;
        private String status;

        ContactMessageDTOBuilder() {}

        public ContactMessageDTOBuilder id(Long id) { this.id = id; return this; }
        public ContactMessageDTOBuilder name(String name) { this.name = name; return this; }
        public ContactMessageDTOBuilder email(String email) { this.email = email; return this; }
        public ContactMessageDTOBuilder subject(String subject) { this.subject = subject; return this; }
        public ContactMessageDTOBuilder message(String message) { this.message = message; return this; }
        public ContactMessageDTOBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public ContactMessageDTOBuilder status(String status) { this.status = status; return this; }

        public ContactMessageDTO build() {
            return new ContactMessageDTO(id, name, email, subject, message, createdAt, status);
        }
    }
}
