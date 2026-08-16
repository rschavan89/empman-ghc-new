import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { EmployeeForm } from '../components/Employee/EmployeeForm';
import { Alert, LoadingSpinner } from '../components/Layout/Header';
import { useEmployees } from '../hooks/useEmployees';
import employeeService from '../services/employeeService';

/**
 * EditEmployeePage - Page for editing an existing employee.
 */
export function EditEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateEmployee } = useEmployees(employeeService);
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const data = await employeeService.getEmployeeById(id);
        setEmployee(data);
      } catch (err) {
        setError(err.message || 'Failed to load employee');
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleSubmit = async (employeeData) => {
    try {
      setIsSaving(true);
      setError(null);
      await updateEmployee(id, employeeData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/employees');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to update employee');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!employee) {
    return <div className="error-state">Employee not found</div>;
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Edit Employee</h2>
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
          message="Employee updated successfully! Redirecting..."
        />
      )}

      <EmployeeForm
        initialEmployee={employee}
        onSubmit={handleSubmit}
        isLoading={isSaving}
      />
    </div>
  );
}
