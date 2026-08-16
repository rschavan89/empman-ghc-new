package com.empman.validator;

import com.empman.dto.EmployeeDTO;
import com.empman.exception.EmailAlreadyExistsException;
import com.empman.repository.EmployeeRepository;
import com.empman.entity.Employee;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

/**
 * Unit Tests for EmployeeValidator.
 * Tests validation logic for email uniqueness and employee data.
 */
@ExtendWith(MockitoExtension.class)
class EmployeeValidatorTest {

    @Mock
    private EmployeeRepository employeeRepository;

    @InjectMocks
    private EmployeeValidator employeeValidator;

    private EmployeeDTO employeeDTO;

    @BeforeEach
    void setUp() {
        employeeDTO = new EmployeeDTO(
            null,
            "John Doe",
            "john.doe@example.com",
            "Engineering",
            50000.0
        );
    }

    // ==================== EMAIL UNIQUENESS TESTS ====================

    @Test
    void testValidateEmailUniquenessForCreate_Success() {
        // Arrange
        when(employeeRepository.existsByEmail("john.doe@example.com")).thenReturn(false);

        // Act & Assert - Should not throw exception
        assertDoesNotThrow(() -> {
            employeeValidator.validateEmailUniquenessForCreate("john.doe@example.com");
        });
    }

    @Test
    void testValidateEmailUniquenessForCreate_EmailExists() {
        // Arrange
        when(employeeRepository.existsByEmail("john.doe@example.com")).thenReturn(true);

        // Act & Assert
        assertThrows(EmailAlreadyExistsException.class, () -> {
            employeeValidator.validateEmailUniquenessForCreate("john.doe@example.com");
        });
    }

    @Test
    void testValidateEmailUniquenessForUpdate_SameEmail() {
        // Arrange
        Employee existingEmployee = new Employee(
            1L, "John Doe", "john.doe@example.com", "Engineering", 50000.0,
            System.currentTimeMillis(), System.currentTimeMillis()
        );
        when(employeeRepository.findByEmail("john.doe@example.com"))
            .thenReturn(Optional.of(existingEmployee));

        // Act & Assert - Should not throw exception (same employee)
        assertDoesNotThrow(() -> {
            employeeValidator.validateEmailUniquenessForUpdate("john.doe@example.com", 1L);
        });
    }

    @Test
    void testValidateEmailUniquenessForUpdate_DifferentEmployee() {
        // Arrange
        Employee otherEmployee = new Employee(
            2L, "Jane Smith", "john.doe@example.com", "HR", 45000.0,
            System.currentTimeMillis(), System.currentTimeMillis()
        );
        when(employeeRepository.findByEmail("john.doe@example.com"))
            .thenReturn(Optional.of(otherEmployee));

        // Act & Assert
        assertThrows(EmailAlreadyExistsException.class, () -> {
            employeeValidator.validateEmailUniquenessForUpdate("john.doe@example.com", 1L);
        });
    }

    @Test
    void testValidateEmailUniquenessForUpdate_NewEmail() {
        // Arrange
        when(employeeRepository.findByEmail("newemail@example.com"))
            .thenReturn(Optional.empty());

        // Act & Assert - Should not throw exception
        assertDoesNotThrow(() -> {
            employeeValidator.validateEmailUniquenessForUpdate("newemail@example.com", 1L);
        });
    }

    // ==================== EMPLOYEE DATA VALIDATION TESTS ====================

    @Test
    void testValidateEmployeeData_Valid() {
        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertTrue(result);
    }

    @Test
    void testValidateEmployeeData_NullName() {
        // Arrange
        employeeDTO.setName(null);

        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertFalse(result);
    }

    @Test
    void testValidateEmployeeData_BlankName() {
        // Arrange
        employeeDTO.setName("   ");

        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertFalse(result);
    }

    @Test
    void testValidateEmployeeData_NullEmail() {
        // Arrange
        employeeDTO.setEmail(null);

        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertFalse(result);
    }

    @Test
    void testValidateEmployeeData_BlankEmail() {
        // Arrange
        employeeDTO.setEmail("   ");

        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertFalse(result);
    }

    @Test
    void testValidateEmployeeData_NullDepartment() {
        // Arrange
        employeeDTO.setDepartment(null);

        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertFalse(result);
    }

    @Test
    void testValidateEmployeeData_BlankDepartment() {
        // Arrange
        employeeDTO.setDepartment("   ");

        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertFalse(result);
    }

    @Test
    void testValidateEmployeeData_NullSalary() {
        // Arrange
        employeeDTO.setSalary(null);

        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertFalse(result);
    }

    @Test
    void testValidateEmployeeData_ZeroSalary() {
        // Arrange
        employeeDTO.setSalary(0.0);

        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertFalse(result);
    }

    @Test
    void testValidateEmployeeData_NegativeSalary() {
        // Arrange
        employeeDTO.setSalary(-5000.0);

        // Act
        boolean result = employeeValidator.validateEmployeeData(employeeDTO);

        // Assert
        assertFalse(result);
    }
}
