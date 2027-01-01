package com.example.BLL;

import com.example.DAL.EmployeeRepository;
import com.example.DTO.EmployeeRequestDto;
import com.example.Entity.Employee;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements IEmployeeService {

    private final EmployeeRepository employeeRepository;

    @Override
    public Employee createEmployee(EmployeeRequestDto dto) {
        if (employeeRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists: " + dto.getEmail());
        }
        if (employeeRepository.findByEmployeeCode(dto.getEmployeeCode()).isPresent()) {
            throw new RuntimeException("Employee code already exists: " + dto.getEmployeeCode());
        }

        Employee employee = Employee.builder()
                .employeeCode(dto.getEmployeeCode())
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
                .email(dto.getEmail())
                .mobileNumber(dto.getMobileNumber())
                .gender(dto.getGender())
                .dateOfBirth(dto.getDateOfBirth())
                .department(dto.getDepartment())
                .designation(dto.getDesignation())
                .salary(dto.getSalary())
                .joiningDate(dto.getJoiningDate())
                .address(dto.getAddress())
                .isActive(dto.getIsActive() != null ? dto.getIsActive() : true)
                .build();

        return employeeRepository.save(employee);
    }

    @Override
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @Override
    public Employee getEmployeeById(Integer id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with ID: " + id));
    }

    @Override
    public Employee updateEmployee(Integer id, EmployeeRequestDto dto) {
        Employee existing = getEmployeeById(id);

        if (!existing.getEmail().equalsIgnoreCase(dto.getEmail()) &&
                employeeRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists: " + dto.getEmail());
        }
        if (!existing.getEmployeeCode().equalsIgnoreCase(dto.getEmployeeCode()) &&
                employeeRepository.findByEmployeeCode(dto.getEmployeeCode()).isPresent()) {
            throw new RuntimeException("Employee code already exists: " + dto.getEmployeeCode());
        }

        existing.setEmployeeCode(dto.getEmployeeCode());
        existing.setFirstName(dto.getFirstName());
        existing.setLastName(dto.getLastName());
        existing.setEmail(dto.getEmail());
        existing.setMobileNumber(dto.getMobileNumber());
        existing.setGender(dto.getGender());
        existing.setDateOfBirth(dto.getDateOfBirth());
        existing.setDepartment(dto.getDepartment());
        existing.setDesignation(dto.getDesignation());
        existing.setSalary(dto.getSalary());
        existing.setJoiningDate(dto.getJoiningDate());
        existing.setAddress(dto.getAddress());

        return employeeRepository.save(existing);
    }

    @Override
    public void deleteEmployee(Integer id) {
        Employee existing = getEmployeeById(id);
        employeeRepository.delete(existing);
    }

    @Override
    public List<Employee> searchEmployees(String keyword) {
        return employeeRepository.searchEmployees(keyword);
    }

    @Override
    public Employee toggleEmployeeStatus(Integer id) {
        Employee existing = getEmployeeById(id);
        existing.setIsActive(!Boolean.TRUE.equals(existing.getIsActive()));
        return employeeRepository.save(existing);
    }
}