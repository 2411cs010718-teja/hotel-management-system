package com.hotel.hms.dto;

public class CustomerDTO {
    private Long id;
    private UserDTO user;
    private String firstName;
    private String lastName;
    private String documentType;
    private String documentNumber;
    private String address;
    private String gender;

    public CustomerDTO() {}

    public CustomerDTO(Long id, UserDTO user, String firstName, String lastName, String documentType, String documentNumber, String address, String gender) {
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

    public UserDTO getUser() { return user; }
    public void setUser(UserDTO user) { this.user = user; }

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

    public static CustomerDTOBuilder builder() {
        return new CustomerDTOBuilder();
    }

    public static class CustomerDTOBuilder {
        private Long id;
        private UserDTO user;
        private String firstName;
        private String lastName;
        private String documentType;
        private String documentNumber;
        private String address;
        private String gender;

        CustomerDTOBuilder() {}

        public CustomerDTOBuilder id(Long id) { this.id = id; return this; }
        public CustomerDTOBuilder user(UserDTO user) { this.user = user; return this; }
        public CustomerDTOBuilder firstName(String firstName) { this.firstName = firstName; return this; }
        public CustomerDTOBuilder lastName(String lastName) { this.lastName = lastName; return this; }
        public CustomerDTOBuilder documentType(String documentType) { this.documentType = documentType; return this; }
        public CustomerDTOBuilder documentNumber(String documentNumber) { this.documentNumber = documentNumber; return this; }
        public CustomerDTOBuilder address(String address) { this.address = address; return this; }
        public CustomerDTOBuilder gender(String gender) { this.gender = gender; return this; }

        public CustomerDTO build() {
            return new CustomerDTO(id, user, firstName, lastName, documentType, documentNumber, address, gender);
        }
    }
}
