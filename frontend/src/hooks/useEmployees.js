import { useState, useCallback } from 'react';

/**
 * useEmployees - Custom hook for managing employee data.
 * Handles fetching, creating, updating, and deleting employees.
 */
export function useEmployees(employeeService) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch all employees.
   */
  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err.message || 'Failed to load employees');
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  }, [employeeService]);

  /**
   * Create a new employee.
   */
  const addEmployee = useCallback(
    async (employeeData) => {
      try {
        setError(null);
        const newEmployee = await employeeService.createEmployee(employeeData);
        setEmployees([...employees, newEmployee]);
        return newEmployee;
      } catch (err) {
        setError(err.message || 'Failed to create employee');
        throw err;
      }
    },
    [employees, employeeService]
  );

  /**
   * Update an existing employee.
   */
  const updateEmployee = useCallback(
    async (id, employeeData) => {
      try {
        setError(null);
        const updatedEmployee = await employeeService.updateEmployee(id, employeeData);
        setEmployees(
          employees.map((emp) => (emp.id === id ? updatedEmployee : emp))
        );
        return updatedEmployee;
      } catch (err) {
        setError(err.message || 'Failed to update employee');
        throw err;
      }
    },
    [employees, employeeService]
  );

  /**
   * Delete an employee.
   */
  const deleteEmployee = useCallback(
    async (id) => {
      try {
        setError(null);
        await employeeService.deleteEmployee(id);
        setEmployees(employees.filter((emp) => emp.id !== id));
      } catch (err) {
        setError(err.message || 'Failed to delete employee');
        throw err;
      }
    },
    [employees, employeeService]
  );

  return {
    employees,
    loading,
    error,
    fetchEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  };
}
