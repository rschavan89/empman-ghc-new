package com.empman.service;

import com.empman.dto.EmployeeDTO;
import com.empman.entity.Employee;
import com.empman.exception.EmployeeNotFoundException;
import com.empman.exception.EmailAlreadyExistsException;
import com.empman.repository.EmployeeRepository;
import com.empman.validator.EmployeeValidator;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Unit Tests for EmployeeService.
 * Tests all CRUD operations and validation logic.
 */
@ExtendWith(MockitoExtension.class)
class EmployeeServiceTest {

    @Mock
    private EmployeeRepository employeeRepository;

    @Mock
    private EmployeeValidator employeeValidator;

    @InjectMocks
    private EmployeeService employeeService;

    private EmployeeDTO employeeDTO;
    private Employee employee;

    @BeforeEach
    void setUp() {
        employeeDTO = new EmployeeDTO(
            null,
            "John Doe",
            "john.doe@example.com",
            "Engineering",
            50000.0
        );

        employee = new Employee(
            1L,
            "John Doe",
            "john.doe@example.com",
            "Engineering",
            50000.0,
            System.currentTimeMillis(),
            System.currentTimeMillis()
        );
    }

    // ==================== CREATE EMPLOYEE TESTS ====================

    @Test
    void testCreateEmployee_Success() {
        // Arrange
        doNothing().when(employeeValidator).validateEmailUniquenessForCreate(employeeDTO.getEmail());
        when(employeeRepository.save(any(Employee.class))).thenReturn(employee);

        // Act
        EmployeeDTO result = employeeService.createEmployee(employeeDTO);

        // Assert
        assertNotNull(result);
        assertEquals("John Doe", result.getName());
        assertEquals("john.doe@example.com", result.getEmail());
        assertEquals("Engineering", result.getDepartment());
        assertEquals(50000.0, result.getSalary());
        
        verify(employeeValidator, times(1)).validateEmailUniquenessForCreate(employeeDTO.getEmail());
        verify(employeeRepository, times(1)).save(any(Employee.class));
    }

    @Test
    void testCreateEmployee_EmailAlreadyExists() {
        // Arrange
        doThrow(EmailAlreadyExistsException.withEmail(employeeDTO.getEmail()))
            .when(employeeValidator).validateEmailUniquenessForCreate(employeeDTO.getEmail());

        // Act & Assert
        assertThrows(EmailAlreadyExistsException.class, () -> {
            employeeService.createEmployee(employeeDTO);
        });
        
        verify(employeeRepository, never()).save(any(Employee.class));
    }

    @Test
    void testCreateEmployee_NullEmail() {
        // Arrange
        employeeDTO.setEmail(null);
        doThrow(new NullPointerException()).when(employeeValidator)
            .validateEmailUniquenessForCreate(null);

        // Act & Assert
        assertThrows(Exception.class, () -> {
            employeeService.createEmployee(employeeDTO);
        });
    }

    // ==================== GET ALL EMPLOYEES TESTS ====================

    @Test
    void testGetAllEmployees_Success() {
        // Arrange
        Employee employee2 = new Employee(
            2L, "Jane Smith", "jane.smith@example.com", "HR", 45000.0,
            System.currentTimeMillis(), System.currentTimeMillis()
        );
        List<Employee> employees = Arrays.asList(employee, employee2);
        when(employeeRepository.findAll()).thenReturn(employees);

        // Act
        List<EmployeeDTO> result = employeeService.getAllEmployees();

        // Assert
        assertNotNull(result);
        assertEquals(2, result.size());
        assertEquals("John Doe", result.get(0).getName());
        assertEquals("Jane Smith", result.get(1).getName());
        
        verify(employeeRepository, times(1)).findAll();
    }

    @Test
    void testGetAllEmployees_EmptyList() {
        // Arrange
        when(employeeRepository.findAll()).thenReturn(Arrays.asList());

        // Act
        List<EmployeeDTO> result = employeeService.getAllEmployees();

        // Assert
        assertNotNull(result);
        assertEquals(0, result.size());
        
        verify(employeeRepository, times(1)).findAll();
    }

    // ==================== GET EMPLOYEE BY ID TESTS ====================

    @Test
    void testGetEmployeeById_Success() {
        // Arrange
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));

        // Act
        EmployeeDTO result = employeeService.getEmployeeById(1L);

        // Assert
        assertNotNull(result);
        assertEquals(1L, result.getId());
        assertEquals("John Doe", result.getName());
        assertEquals("john.doe@example.com", result.getEmail());
        
        verify(employeeRepository, times(1)).findById(1L);
    }

    @Test
    void testGetEmployeeById_NotFound() {
        // Arrange
        when(employeeRepository.findById(99L)).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(EmployeeNotFoundException.class, () -> {
            employeeService.getEmployeeById(99L);
        });
        
        verify(employeeRepository, times(1)).findById(99L);
    }

    // ==================== UPDATE EMPLOYEE TESTS ====================

    @Test
    void testUpdateEmployee_Success() {
        // Arrange
        EmployeeDTO updateDTO = new EmployeeDTO(
            1L, "John Updated", "john.doe@example.com", "Management", 60000.0
        );
        Employee updatedEmployee = new Employee(
            1L, "John Updated", "john.doe@example.com", "Management", 60000.0,
            employee.getCreatedAt(), System.currentTimeMillis()
        );
        
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));
        doNothing().when(employeeValidator).validateEmailUniquenessForUpdate(
            updateDTO.getEmail(), 1L
        );
        when(employeeRepository.save(any(Employee.class))).thenReturn(updatedEmployee);

        // Act
        EmployeeDTO result = employeeService.updateEmployee(1L, updateDTO);

        // Assert
        assertNotNull(result);
        assertEquals("John Updated", result.getName());
        assertEquals("Management", result.getDepartment());
        assertEquals(60000.0, result.getSalary());
        
        verify(employeeRepository, times(1)).findById(1L);
        verify(employeeRepository, times(1)).save(any(Employee.class));
    }

    @Test
    void testUpdateEmployee_ChangeEmail_Success() {
        // Arrange
        EmployeeDTO updateDTO = new EmployeeDTO(
            1L, "John Doe", "john.newemail@example.com", "Engineering", 50000.0
        );
        Employee updatedEmployee = new Employee(
            1L, "John Doe", "john.newemail@example.com", "Engineering", 50000.0,
            employee.getCreatedAt(), System.currentTimeMillis()
        );
        
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));
        doNothing().when(employeeValidator).validateEmailUniquenessForUpdate(
            "john.newemail@example.com", 1L
        );
        when(employeeRepository.save(any(Employee.class))).thenReturn(updatedEmployee);

        // Act
        EmployeeDTO result = employeeService.updateEmployee(1L, updateDTO);

        // Assert
        assertNotNull(result);
        assertEquals("john.newemail@example.com", result.getEmail());
        
        verify(employeeValidator, times(1)).validateEmailUniquenessForUpdate(
            "john.newemail@example.com", 1L
        );
    }

    @Test
    void testUpdateEmployee_NotFound() {
        // Arrange
        when(employeeRepository.findById(99L)).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(EmployeeNotFoundException.class, () -> {
            employeeService.updateEmployee(99L, employeeDTO);
        });
        
        verify(employeeRepository, never()).save(any(Employee.class));
    }

    @Test
    void testUpdateEmployee_EmailAlreadyExists() {
        // Arrange
        EmployeeDTO updateDTO = new EmployeeDTO(
            1L, "John Doe", "another.email@example.com", "Engineering", 50000.0
        );
        
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));
        doThrow(EmailAlreadyExistsException.withEmail("another.email@example.com"))
            .when(employeeValidator).validateEmailUniquenessForUpdate("another.email@example.com", 1L);

        // Act & Assert
        assertThrows(EmailAlreadyExistsException.class, () -> {
            employeeService.updateEmployee(1L, updateDTO);
        });
        
        verify(employeeRepository, never()).save(any(Employee.class));
    }

    // ==================== DELETE EMPLOYEE TESTS ====================

    @Test
    void testDeleteEmployee_Success() {
        // Arrange
        when(employeeRepository.existsById(1L)).thenReturn(true);
        doNothing().when(employeeRepository).deleteById(1L);

        // Act
        employeeService.deleteEmployee(1L);

        // Assert
        verify(employeeRepository, times(1)).existsById(1L);
        verify(employeeRepository, times(1)).deleteById(1L);
    }

    @Test
    void testDeleteEmployee_NotFound() {
        // Arrange
        when(employeeRepository.existsById(99L)).thenReturn(false);

        // Act & Assert
        assertThrows(EmployeeNotFoundException.class, () -> {
            employeeService.deleteEmployee(99L);
        });
        
        verify(employeeRepository, never()).deleteById(any());
    }
}
