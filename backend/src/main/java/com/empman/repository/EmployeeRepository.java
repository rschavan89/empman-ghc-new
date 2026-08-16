package com.empman.repository;

import com.empman.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Employee Repository - Data access layer for Employee entity.
 * Provides CRUD operations and custom query methods using Spring Data JPA.
 */
@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    
    /**
     * Find an employee by email address.
     * 
     * @param email the employee's email
     * @return Optional containing the employee if found
     */
    Optional<Employee> findByEmail(String email);

    /**
     * Check if an employee with given email exists.
     * 
     * @param email the employee's email
     * @return true if employee exists, false otherwise
     */
    boolean existsByEmail(String email);
}
