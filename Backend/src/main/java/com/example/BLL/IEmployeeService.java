package com.example.BLL;

import com.example.DTO.EmployeeRequestDto;
import com.example.Entity.Employee;
import java.util.List;

public interface IEmployeeService {
    Employee createEmployee(EmployeeRequestDto dto);
    List<Employee> getAllEmployees();
    Employee getEmployeeById(Integer id);
    Employee updateEmployee(Integer id, EmployeeRequestDto dto);
    void deleteEmployee(Integer id);
    List<Employee> searchEmployees(String keyword);
    Employee toggleEmployeeStatus(Integer id);
}