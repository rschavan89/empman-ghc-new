package com.empman.exception;

/**
 * Custom exception for Employee not found scenarios.
 */
public class EmployeeNotFoundException extends RuntimeException {
    
    public EmployeeNotFoundException(String message) {
        super(message);
    }

    public EmployeeNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }

    public static EmployeeNotFoundException byId(Long id) {
        return new EmployeeNotFoundException("Employee with ID " + id + " not found");
    }

    public static EmployeeNotFoundException byEmail(String email) {
        return new EmployeeNotFoundException("Employee with email " + email + " not found");
    }
}
