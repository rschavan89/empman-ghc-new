import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { EmployeeForm } from '../components/Employee/EmployeeForm';
import { Alert, LoadingSpinner } from '../components/Layout/Header';
import { useEmployees } from '../hooks/useEmployees';
import employeeService from '../services/employeeService';

/**
 * AddEmployeePage - Page for adding a new employee.
 */
export function AddEmployeePage() {
  const navigate = useNavigate();
  const { addEmployee } = useEmployees(employeeService);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (employeeData) => {
    try {
      setLoading(true);
      setError(null);
      await addEmployee(employeeData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/employees');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Add New Employee</h2>
      </div>

      {error && (
        <Alert
          type="error"
          message={error}
          onClose={() => setError(null)}
        />
      )}

      {success && (
        <Alert
          type="success"
          message="Employee added successfully! Redirecting..."
        />
      )}

      {loading && <LoadingSpinner />}

      {!loading && (
        <EmployeeForm
          onSubmit={handleSubmit}
          isLoading={loading}
        />
      )}
    </div>
  );
}
