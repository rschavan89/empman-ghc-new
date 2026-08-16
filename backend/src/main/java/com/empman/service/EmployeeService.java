package com.empman.service;

import com.empman.dto.EmployeeDTO;
import com.empman.entity.Employee;
import com.empman.exception.EmployeeNotFoundException;
import com.empman.repository.EmployeeRepository;
import com.empman.validator.EmployeeValidator;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Employee Service - Business logic layer for employee management.
 * Handles CRUD operations with validation.
 */
@Slf4j
@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final EmployeeValidator employeeValidator;

    public EmployeeService(EmployeeRepository employeeRepository, EmployeeValidator employeeValidator) {
        this.employeeRepository = employeeRepository;
        this.employeeValidator = employeeValidator;
    }

    /**
     * Create a new employee.
     * 
     * @param employeeDTO the employee data
     * @return the created employee DTO
     */
    public EmployeeDTO createEmployee(EmployeeDTO employeeDTO) {
        log.info("Creating new employee with email: {}", employeeDTO.getEmail());
        
        // Validate email uniqueness
        employeeValidator.validateEmailUniquenessForCreate(employeeDTO.getEmail());
        
        // Convert DTO to Entity
        Employee employee = new Employee();
        employee.setName(employeeDTO.getName());
        employee.setEmail(employeeDTO.getEmail());
        employee.setDepartment(employeeDTO.getDepartment());
        employee.setSalary(employeeDTO.getSalary());
        
        // Save to database
        Employee savedEmployee = employeeRepository.save(employee);
        log.info("Employee created successfully with ID: {}", savedEmployee.getId());
        
        return convertToDTO(savedEmployee);
    }

    /**
     * Get all employees.
     * 
     * @return list of all employee DTOs
     */
    @Transactional(readOnly = true)
    public List<EmployeeDTO> getAllEmployees() {
        log.debug("Fetching all employees");
        return employeeRepository.findAll()
            .stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    /**
     * Get an employee by ID.
     * 
     * @param id the employee ID
     * @return the employee DTO
     * @throws EmployeeNotFoundException if employee not found
     */
    @Transactional(readOnly = true)
    public EmployeeDTO getEmployeeById(Long id) {
        log.debug("Fetching employee with ID: {}", id);
        
        Employee employee = employeeRepository.findById(id)
            .orElseThrow(() -> EmployeeNotFoundException.byId(id));
        
        return convertToDTO(employee);
    }

    /**
     * Update an existing employee.
     * 
     * @param id the employee ID
     * @param employeeDTO the updated employee data
     * @return the updated employee DTO
     * @throws EmployeeNotFoundException if employee not found
     */
    public EmployeeDTO updateEmployee(Long id, EmployeeDTO employeeDTO) {
        log.info("Updating employee with ID: {}", id);
        
        // Check if employee exists
        Employee employee = employeeRepository.findById(id)
            .orElseThrow(() -> EmployeeNotFoundException.byId(id));
        
        // Validate email uniqueness if email is being changed
        if (!employee.getEmail().equals(employeeDTO.getEmail())) {
            employeeValidator.validateEmailUniquenessForUpdate(employeeDTO.getEmail(), id);
        }
        
        // Update fields
        employee.setName(employeeDTO.getName());
        employee.setEmail(employeeDTO.getEmail());
        employee.setDepartment(employeeDTO.getDepartment());
        employee.setSalary(employeeDTO.getSalary());
        
        // Save updated employee
        Employee updatedEmployee = employeeRepository.save(employee);
        log.info("Employee updated successfully with ID: {}", id);
        
        return convertToDTO(updatedEmployee);
    }

    /**
     * Delete an employee.
     * 
     * @param id the employee ID
     * @throws EmployeeNotFoundException if employee not found
     */
    public void deleteEmployee(Long id) {
        log.info("Deleting employee with ID: {}", id);
        
        // Check if employee exists
        if (!employeeRepository.existsById(id)) {
            throw EmployeeNotFoundException.byId(id);
        }
        
        employeeRepository.deleteById(id);
        log.info("Employee deleted successfully with ID: {}", id);
    }

    /**
     * Convert Employee entity to EmployeeDTO.
     * 
     * @param employee the employee entity
     * @return the employee DTO
     */
    private EmployeeDTO convertToDTO(Employee employee) {
        return new EmployeeDTO(
            employee.getId(),
            employee.getName(),
            employee.getEmail(),
            employee.getDepartment(),
            employee.getSalary()
        );
    }
}
