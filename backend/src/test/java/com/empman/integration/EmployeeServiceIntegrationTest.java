package com.empman.integration;

import com.empman.dto.EmployeeDTO;
import com.empman.entity.Employee;
import com.empman.exception.EmployeeNotFoundException;
import com.empman.repository.EmployeeRepository;
import com.empman.service.EmployeeService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Integration Tests for Employee Service with H2 Database.
 * Tests persistence and database interactions.
 */
@SpringBootTest
@ActiveProfiles("test")
class EmployeeServiceIntegrationTest {

    @Autowired
    private EmployeeService employeeService;

    @Autowired
    private EmployeeRepository employeeRepository;

    private EmployeeDTO employeeDTO;

    @BeforeEach
    void setUp() {
        // Clear repository before each test
        employeeRepository.deleteAll();

        employeeDTO = new EmployeeDTO(
            null,
            "John Doe",
            "john.doe@example.com",
            "Engineering",
            50000.0
        );
    }

    // ==================== CREATE AND PERSIST TESTS ====================

    @Test
    void testCreateEmployeeAndPersist() {
        // Act
        EmployeeDTO createdEmployee = employeeService.createEmployee(employeeDTO);

        // Assert
        assertNotNull(createdEmployee);
        assertNotNull(createdEmployee.getId());
        
        // Verify in database
        Employee employee = employeeRepository.findById(createdEmployee.getId()).orElse(null);
        assertNotNull(employee);
        assertEquals("John Doe", employee.getName());
        assertEquals("john.doe@example.com", employee.getEmail());
    }

    @Test
    void testCreateMultipleEmployees() {
        // Arrange
        EmployeeDTO employee1 = new EmployeeDTO(null, "John", "john@example.com", "Eng", 50000.0);
        EmployeeDTO employee2 = new EmployeeDTO(null, "Jane", "jane@example.com", "HR", 45000.0);

        // Act
        employeeService.createEmployee(employee1);
        employeeService.createEmployee(employee2);

        // Assert
        List<EmployeeDTO> allEmployees = employeeService.getAllEmployees();
        assertEquals(2, allEmployees.size());
    }

    // ==================== RETRIEVE TESTS ====================

    @Test
    void testGetEmployeeById_AfterPersist() {
        // Arrange
        EmployeeDTO createdEmployee = employeeService.createEmployee(employeeDTO);

        // Act
        EmployeeDTO retrievedEmployee = employeeService.getEmployeeById(createdEmployee.getId());

        // Assert
        assertNotNull(retrievedEmployee);
        assertEquals(createdEmployee.getId(), retrievedEmployee.getId());
        assertEquals("John Doe", retrievedEmployee.getName());
    }

    @Test
    void testGetAllEmployees_AfterMultipleCreates() {
        // Arrange
        EmployeeDTO employee1 = new EmployeeDTO(null, "John", "john@example.com", "Eng", 50000.0);
        EmployeeDTO employee2 = new EmployeeDTO(null, "Jane", "jane@example.com", "HR", 45000.0);
        EmployeeDTO employee3 = new EmployeeDTO(null, "Bob", "bob@example.com", "Sales", 40000.0);

        employeeService.createEmployee(employee1);
        employeeService.createEmployee(employee2);
        employeeService.createEmployee(employee3);

        // Act
        List<EmployeeDTO> allEmployees = employeeService.getAllEmployees();

        // Assert
        assertEquals(3, allEmployees.size());
    }

    // ==================== UPDATE AND PERSIST TESTS ====================

    @Test
    void testUpdateEmployeeAndPersist() {
        // Arrange
        EmployeeDTO createdEmployee = employeeService.createEmployee(employeeDTO);
        EmployeeDTO updateDTO = new EmployeeDTO(
            createdEmployee.getId(),
            "John Updated",
            "john.doe@example.com",
            "Management",
            60000.0
        );

        // Act
        EmployeeDTO updatedEmployee = employeeService.updateEmployee(createdEmployee.getId(), updateDTO);

        // Assert
        assertEquals("John Updated", updatedEmployee.getName());
        assertEquals("Management", updatedEmployee.getDepartment());
        assertEquals(60000.0, updatedEmployee.getSalary());

        // Verify in database
        Employee employee = employeeRepository.findById(updatedEmployee.getId()).orElse(null);
        assertNotNull(employee);
        assertEquals("John Updated", employee.getName());
        assertEquals("Management", employee.getDepartment());
    }

    // ==================== DELETE AND PERSIST TESTS ====================

    @Test
    void testDeleteEmployeeAndVerify() {
        // Arrange
        EmployeeDTO createdEmployee = employeeService.createEmployee(employeeDTO);
        Long employeeId = createdEmployee.getId();

        // Act
        employeeService.deleteEmployee(employeeId);

        // Assert
        assertFalse(employeeRepository.existsById(employeeId));
        assertThrows(EmployeeNotFoundException.class, () -> {
            employeeService.getEmployeeById(employeeId);
        });
    }

    // ==================== EMAIL UNIQUENESS TESTS ====================

    @Test
    void testEmailUniquenessConstraint_Create() {
        // Arrange
        employeeService.createEmployee(employeeDTO);

        EmployeeDTO duplicate = new EmployeeDTO(
            null,
            "Another Person",
            "john.doe@example.com", // Same email
            "Finance",
            55000.0
        );

        // Act & Assert - Should throw exception
        assertThrows(Exception.class, () -> {
            employeeService.createEmployee(duplicate);
        });
    }

    @Test
    void testEmailUniquenessConstraint_Update() {
        // Arrange
        EmployeeDTO emp1 = employeeService.createEmployee(employeeDTO);
        
        EmployeeDTO emp2DTO = new EmployeeDTO(null, "Jane", "jane@example.com", "HR", 45000.0);
        EmployeeDTO emp2 = employeeService.createEmployee(emp2DTO);

        EmployeeDTO updateDTO = new EmployeeDTO(
            emp2.getId(),
            "Jane",
            "john.doe@example.com", // Try to use emp1's email
            "HR",
            45000.0
        );

        // Act & Assert - Should throw exception
        assertThrows(Exception.class, () -> {
            employeeService.updateEmployee(emp2.getId(), updateDTO);
        });
    }
}
