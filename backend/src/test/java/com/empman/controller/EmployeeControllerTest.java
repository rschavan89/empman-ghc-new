package com.empman.controller;

import com.empman.dto.EmployeeDTO;
import com.empman.service.EmployeeService;
import com.empman.exception.EmployeeNotFoundException;
import com.empman.exception.EmailAlreadyExistsException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Unit Tests for EmployeeController using MockMvc.
 * Tests all REST API endpoints.
 */
@WebMvcTest(EmployeeController.class)
class EmployeeControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private EmployeeService employeeService;

    @Autowired
    private ObjectMapper objectMapper;

    private EmployeeDTO employeeDTO;

    @BeforeEach
    void setUp() {
        employeeDTO = new EmployeeDTO(
            1L,
            "John Doe",
            "john.doe@example.com",
            "Engineering",
            50000.0
        );
    }

    // ==================== POST /api/employees TESTS ====================

    @Test
    void testCreateEmployee_Success() throws Exception {
        // Arrange
        when(employeeService.createEmployee(any(EmployeeDTO.class))).thenReturn(employeeDTO);

        // Act & Assert
        mockMvc.perform(post("/api/employees")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(employeeDTO)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.name").value("John Doe"))
            .andExpect(jsonPath("$.email").value("john.doe@example.com"))
            .andExpect(jsonPath("$.department").value("Engineering"))
            .andExpect(jsonPath("$.salary").value(50000.0));

        verify(employeeService, times(1)).createEmployee(any(EmployeeDTO.class));
    }

    @Test
    void testCreateEmployee_InvalidEmail() throws Exception {
        // Arrange
        employeeDTO.setEmail("invalid-email");

        // Act & Assert
        mockMvc.perform(post("/api/employees")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(employeeDTO)))
            .andExpect(status().isBadRequest());

        verify(employeeService, never()).createEmployee(any(EmployeeDTO.class));
    }

    @Test
    void testCreateEmployee_MissingName() throws Exception {
        // Arrange
        employeeDTO.setName(null);

        // Act & Assert
        mockMvc.perform(post("/api/employees")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(employeeDTO)))
            .andExpect(status().isBadRequest());

        verify(employeeService, never()).createEmployee(any(EmployeeDTO.class));
    }

    @Test
    void testCreateEmployee_EmailAlreadyExists() throws Exception {
        // Arrange
        when(employeeService.createEmployee(any(EmployeeDTO.class)))
            .thenThrow(EmailAlreadyExistsException.withEmail("john.doe@example.com"));

        // Act & Assert
        mockMvc.perform(post("/api/employees")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(employeeDTO)))
            .andExpect(status().isConflict());

        verify(employeeService, times(1)).createEmployee(any(EmployeeDTO.class));
    }

    @Test
    void testCreateEmployee_NegativeSalary() throws Exception {
        // Arrange
        employeeDTO.setSalary(-1000.0);

        // Act & Assert
        mockMvc.perform(post("/api/employees")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(employeeDTO)))
            .andExpect(status().isBadRequest());

        verify(employeeService, never()).createEmployee(any(EmployeeDTO.class));
    }

    // ==================== GET /api/employees TESTS ====================

    @Test
    void testGetAllEmployees_Success() throws Exception {
        // Arrange
        EmployeeDTO employee2 = new EmployeeDTO(
            2L, "Jane Smith", "jane.smith@example.com", "HR", 45000.0
        );
        List<EmployeeDTO> employees = Arrays.asList(employeeDTO, employee2);
        when(employeeService.getAllEmployees()).thenReturn(employees);

        // Act & Assert
        mockMvc.perform(get("/api/employees")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].id").value(1))
            .andExpect(jsonPath("$[0].name").value("John Doe"))
            .andExpect(jsonPath("$[1].id").value(2))
            .andExpect(jsonPath("$[1].name").value("Jane Smith"));

        verify(employeeService, times(1)).getAllEmployees();
    }

    @Test
    void testGetAllEmployees_Empty() throws Exception {
        // Arrange
        when(employeeService.getAllEmployees()).thenReturn(Arrays.asList());

        // Act & Assert
        mockMvc.perform(get("/api/employees")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(0));

        verify(employeeService, times(1)).getAllEmployees();
    }

    // ==================== GET /api/employees/{id} TESTS ====================

    @Test
    void testGetEmployeeById_Success() throws Exception {
        // Arrange
        when(employeeService.getEmployeeById(1L)).thenReturn(employeeDTO);

        // Act & Assert
        mockMvc.perform(get("/api/employees/1")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.name").value("John Doe"))
            .andExpect(jsonPath("$.email").value("john.doe@example.com"));

        verify(employeeService, times(1)).getEmployeeById(1L);
    }

    @Test
    void testGetEmployeeById_NotFound() throws Exception {
        // Arrange
        when(employeeService.getEmployeeById(99L))
            .thenThrow(EmployeeNotFoundException.byId(99L));

        // Act & Assert
        mockMvc.perform(get("/api/employees/99")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isNotFound());

        verify(employeeService, times(1)).getEmployeeById(99L);
    }

    // ==================== PUT /api/employees/{id} TESTS ====================

    @Test
    void testUpdateEmployee_Success() throws Exception {
        // Arrange
        EmployeeDTO updateDTO = new EmployeeDTO(
            1L, "John Updated", "john.doe@example.com", "Management", 60000.0
        );
        when(employeeService.updateEmployee(eq(1L), any(EmployeeDTO.class))).thenReturn(updateDTO);

        // Act & Assert
        mockMvc.perform(put("/api/employees/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(updateDTO)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("John Updated"))
            .andExpect(jsonPath("$.department").value("Management"))
            .andExpect(jsonPath("$.salary").value(60000.0));

        verify(employeeService, times(1)).updateEmployee(eq(1L), any(EmployeeDTO.class));
    }

    @Test
    void testUpdateEmployee_NotFound() throws Exception {
        // Arrange
        when(employeeService.updateEmployee(eq(99L), any(EmployeeDTO.class)))
            .thenThrow(EmployeeNotFoundException.byId(99L));

        // Act & Assert
        mockMvc.perform(put("/api/employees/99")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(employeeDTO)))
            .andExpect(status().isNotFound());

        verify(employeeService, times(1)).updateEmployee(eq(99L), any(EmployeeDTO.class));
    }

    @Test
    void testUpdateEmployee_InvalidData() throws Exception {
        // Arrange
        EmployeeDTO invalidDTO = new EmployeeDTO(
            1L, "", "john.doe@example.com", "Engineering", 50000.0
        );

        // Act & Assert
        mockMvc.perform(put("/api/employees/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(invalidDTO)))
            .andExpect(status().isBadRequest());

        verify(employeeService, never()).updateEmployee(any(), any());
    }

    // ==================== DELETE /api/employees/{id} TESTS ====================

    @Test
    void testDeleteEmployee_Success() throws Exception {
        // Arrange
        doNothing().when(employeeService).deleteEmployee(1L);

        // Act & Assert
        mockMvc.perform(delete("/api/employees/1")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        verify(employeeService, times(1)).deleteEmployee(1L);
    }

    @Test
    void testDeleteEmployee_NotFound() throws Exception {
        // Arrange
        doThrow(EmployeeNotFoundException.byId(99L))
            .when(employeeService).deleteEmployee(99L);

        // Act & Assert
        mockMvc.perform(delete("/api/employees/99")
                .contentType(MediaType.APPLICATION_JSON))
            .andExpect(status().isNotFound());

        verify(employeeService, times(1)).deleteEmployee(99L);
    }
}
