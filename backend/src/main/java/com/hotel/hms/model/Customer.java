package com.hotel.hms.model;

import jakarta.persistence.*;

@Entity
@Table(name = "customers")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JoinColumn(name = "user_id", unique = true, nullable = false)
    private User user;

    @Column(name = "first_name", nullable = false, length = 50)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 50)
    private String lastName;

    @Column(name = "document_type", length = 50)
    private String documentType;

    @Column(name = "document_number", length = 50)
    private String documentNumber;

    @Column(columnDefinition = "TEXT")
    private String address;

    @Column(length = 10)
    private String gender;

    public Customer() {}

    public Customer(Long id, User user, String firstName, String lastName, String documentType, String documentNumber, String address, String gender) {
        this.id = id;
        this.user = user;
        this.firstName = firstName;
        this.lastName = lastName;
        this.documentType = documentType;
        this.documentNumber = documentNumber;
        this.address = address;
        this.gender = gender;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getDocumentType() { return documentType; }
    public void setDocumentType(String documentType) { this.documentType = documentType; }

    public String getDocumentNumber() { return documentNumber; }
    public void setDocumentNumber(String documentNumber) { this.documentNumber = documentNumber; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public static CustomerBuilder builder() {
        return new CustomerBuilder();
    }

    public static class CustomerBuilder {
        private Long id;
        private User user;
        private String firstName;
        private String lastName;
        private String documentType;
        private String documentNumber;
        private String address;
        private String gender;

        CustomerBuilder() {}

        public CustomerBuilder id(Long id) { this.id = id; return this; }
        public CustomerBuilder user(User user) { this.user = user; return this; }
        public CustomerBuilder firstName(String firstName) { this.firstName = firstName; return this; }
        public CustomerBuilder lastName(String lastName) { this.lastName = lastName; return this; }
        public CustomerBuilder documentType(String documentType) { this.documentType = documentType; return this; }
        public CustomerBuilder documentNumber(String documentNumber) { this.documentNumber = documentNumber; return this; }
        public CustomerBuilder address(String address) { this.address = address; return this; }
        public CustomerBuilder gender(String gender) { this.gender = gender; return this; }

        public Customer build() {
            return new Customer(id, user, firstName, lastName, documentType, documentNumber, address, gender);
        }
    }
}
