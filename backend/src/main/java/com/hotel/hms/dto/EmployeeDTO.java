package com.hotel.hms.dto;

import java.time.LocalDate;

public class EmployeeDTO {
    private Long id;
    private UserDTO user;
    private String firstName;
    private String lastName;
    private String jobTitle;
    private Double salary;
    private LocalDate hireDate;
    private String department;

    public EmployeeDTO() {}

    public EmployeeDTO(Long id, UserDTO user, String firstName, String lastName, String jobTitle, Double salary, LocalDate hireDate, String department) {
        this.id = id;
        this.user = user;
        this.firstName = firstName;
        this.lastName = lastName;
        this.jobTitle = jobTitle;
        this.salary = salary;
        this.hireDate = hireDate;
        this.department = department;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public UserDTO getUser() { return user; }
    public void setUser(UserDTO user) { this.user = user; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public Double getSalary() { return salary; }
    public void setSalary(Double salary) { this.salary = salary; }

    public LocalDate getHireDate() { return hireDate; }
    public void setHireDate(LocalDate hireDate) { this.hireDate = hireDate; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public static EmployeeDTOBuilder builder() {
        return new EmployeeDTOBuilder();
    }

    public static class EmployeeDTOBuilder {
        private Long id;
        private UserDTO user;
        private String firstName;
        private String lastName;
        private String jobTitle;
        private Double salary;
        private LocalDate hireDate;
        private String department;

        EmployeeDTOBuilder() {}

        public EmployeeDTOBuilder id(Long id) { this.id = id; return this; }
        public EmployeeDTOBuilder user(UserDTO user) { this.user = user; return this; }
        public EmployeeDTOBuilder firstName(String firstName) { this.firstName = firstName; return this; }
        public EmployeeDTOBuilder lastName(String lastName) { this.lastName = lastName; return this; }
        public EmployeeDTOBuilder jobTitle(String jobTitle) { this.jobTitle = jobTitle; return this; }
        public EmployeeDTOBuilder salary(Double salary) { this.salary = salary; return this; }
        public EmployeeDTOBuilder hireDate(LocalDate hireDate) { this.hireDate = hireDate; return this; }
        public EmployeeDTOBuilder department(String department) { this.department = department; return this; }

        public EmployeeDTO build() {
            return new EmployeeDTO(id, user, firstName, lastName, jobTitle, salary, hireDate, department);
        }
    }
}
