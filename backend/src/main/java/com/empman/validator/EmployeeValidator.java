package com.empman.validator;

import com.empman.dto.EmployeeDTO;
import com.empman.exception.EmailAlreadyExistsException;
import com.empman.repository.EmployeeRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/**
 * Employee Validator - Validates employee data.
 * Performs business logic validation such as email uniqueness.
 */
@Slf4j
@Component
public class EmployeeValidator {

    private final EmployeeRepository employeeRepository;

    public EmployeeValidator(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    /**
     * Validate email uniqueness for new employee.
     * 
     * @param email the email to validate
     * @throws EmailAlreadyExistsException if email already exists
     */
    public void validateEmailUniquenessForCreate(String email) {
        if (employeeRepository.existsByEmail(email)) {
            log.warn("Email already exists: {}", email);
            throw EmailAlreadyExistsException.withEmail(email);
        }
    }

    /**
     * Validate email uniqueness for employee update.
     * Allows the same employee to keep their email.
     * 
     * @param email the email to validate
     * @param employeeId the employee ID being updated
     * @throws EmailAlreadyExistsException if email already exists for another employee
     */
    public void validateEmailUniquenessForUpdate(String email, Long employeeId) {
        var existingEmployee = employeeRepository.findByEmail(email);
        
        if (existingEmployee.isPresent() && !existingEmployee.get().getId().equals(employeeId)) {
            log.warn("Email already exists for another employee: {}", email);
            throw EmailAlreadyExistsException.withEmail(email);
        }
    }

    /**
     * Validate employee data.
     * 
     * @param employeeDTO the employee data to validate
     * @return true if valid
     */
    public boolean validateEmployeeData(EmployeeDTO employeeDTO) {
        if (employeeDTO.getName() == null || employeeDTO.getName().isBlank()) {
            log.warn("Invalid employee data: name is blank");
            return false;
        }
        
        if (employeeDTO.getEmail() == null || employeeDTO.getEmail().isBlank()) {
            log.warn("Invalid employee data: email is blank");
            return false;
        }
        
        if (employeeDTO.getDepartment() == null || employeeDTO.getDepartment().isBlank()) {
            log.warn("Invalid employee data: department is blank");
            return false;
        }
        
        if (employeeDTO.getSalary() == null || employeeDTO.getSalary() <= 0) {
            log.warn("Invalid employee data: salary is invalid");
            return false;
        }
        
        return true;
    }
}
