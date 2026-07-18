package com.hotel.hms.service;

import com.hotel.hms.dto.CustomerDTO;
import com.hotel.hms.dto.UserDTO;
import com.hotel.hms.exception.ResourceNotFoundException;
import com.hotel.hms.model.Customer;
import com.hotel.hms.model.User;
import com.hotel.hms.repository.CustomerRepository;
import com.hotel.hms.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    public List<CustomerDTO> getAllCustomers() {
        return customerRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public CustomerDTO getCustomerByUsername(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer profile not found"));
        return convertToDTO(customer);
    }

    @Transactional
    public CustomerDTO updateCustomerProfile(String username, CustomerDTO customerDTO) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Customer customer = customerRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer profile not found"));

        customer.setFirstName(customerDTO.getFirstName());
        customer.setLastName(customerDTO.getLastName());
        customer.setDocumentType(customerDTO.getDocumentType());
        customer.setDocumentNumber(customerDTO.getDocumentNumber());
        customer.setAddress(customerDTO.getAddress());
        customer.setGender(customerDTO.getGender());

        user.setPhone(customerDTO.getUser().getPhone());
        userRepository.save(user);

        Customer updatedCustomer = customerRepository.save(customer);
        return convertToDTO(updatedCustomer);
    }

    private CustomerDTO convertToDTO(Customer customer) {
        CustomerDTO dto = modelMapper.map(customer, CustomerDTO.class);
        dto.setUser(modelMapper.map(customer.getUser(), UserDTO.class));
        return dto;
    }
}
