package com.hotel.hms.service;

import com.hotel.hms.dto.EmployeeDTO;
import com.hotel.hms.dto.RegisterRequest;
import com.hotel.hms.dto.UserDTO;
import com.hotel.hms.exception.BadRequestException;
import com.hotel.hms.exception.ResourceNotFoundException;
import com.hotel.hms.model.Employee;
import com.hotel.hms.model.Role;
import com.hotel.hms.model.User;
import com.hotel.hms.repository.EmployeeRepository;
import com.hotel.hms.repository.RoleRepository;
import com.hotel.hms.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder encoder;

    @Autowired
    private ModelMapper modelMapper;

    public List<EmployeeDTO> getAllEmployees() {
        return employeeRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public EmployeeDTO createEmployee(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new BadRequestException("Error: Username is already taken!");
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Error: Email is already in use!");
        }

        // Map role name (e.g. ROLE_RECEPTIONIST, ROLE_ADMIN)
        String roleName = request.getRole() != null ? request.getRole() : "ROLE_RECEPTIONIST";
        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found: " + roleName));

        User user = User.builder()
                .username(request.getUsername())
                .password(encoder.encode(request.getPassword() != null ? request.getPassword() : "employee123"))
                .email(request.getEmail())
                .phone(request.getPhone())
                .role(role)
                .enabled(true)
                .build();

        User savedUser = userRepository.save(user);

        Employee employee = Employee.builder()
                .user(savedUser)
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .jobTitle(request.getRole().replace("ROLE_", ""))
                .salary(request.getRole().contains("ADMIN") ? 80000.0 : 40000.0)
                .hireDate(LocalDate.now())
                .department("Hospitality")
                .build();

        Employee savedEmployee = employeeRepository.save(employee);
        return convertToDTO(savedEmployee);
    }

    @Transactional
    public EmployeeDTO updateEmployee(Long id, EmployeeDTO employeeDTO) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));

        employee.setFirstName(employeeDTO.getFirstName());
        employee.setLastName(employeeDTO.getLastName());
        employee.setJobTitle(employeeDTO.getJobTitle());
        employee.setSalary(employeeDTO.getSalary());
        employee.setDepartment(employeeDTO.getDepartment());

        if (employeeDTO.getUser() != null) {
            User user = employee.getUser();
            user.setEmail(employeeDTO.getUser().getEmail());
            user.setPhone(employeeDTO.getUser().getPhone());
            userRepository.save(user);
        }

        Employee updatedEmployee = employeeRepository.save(employee);
        return convertToDTO(updatedEmployee);
    }

    @Transactional
    public void deleteEmployee(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
        
        employeeRepository.delete(employee);
    }

    private EmployeeDTO convertToDTO(Employee employee) {
        EmployeeDTO dto = modelMapper.map(employee, EmployeeDTO.class);
        dto.setUser(modelMapper.map(employee.getUser(), UserDTO.class));
        return dto;
    }
}
