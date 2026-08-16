import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { EmployeeList } from '../components/Employee/EmployeeList';
import { Alert, LoadingSpinner, Modal } from '../components/Layout/Header';
import { useEmployees } from '../hooks/useEmployees';
import employeeService from '../services/employeeService';

/**
 * EmployeeListPage - Page for displaying all employees.
 */
export function EmployeeListPage() {
  const { employees, loading, error, fetchEmployees, deleteEmployee } = useEmployees(employeeService);
  const [deleteError, setDeleteError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleDeleteClick = (employeeId) => {
    setSelectedEmployeeId(employeeId);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      setDeleteError(null);
      await deleteEmployee(selectedEmployeeId);
      setShowDeleteModal(false);
      setDeleteSuccess(true);
      setTimeout(() => setDeleteSuccess(false), 3000);
    } catch (err) {
      setDeleteError(err.message || 'Failed to delete employee');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Employees</h2>
        <Link to="/add" className="btn btn-primary">
          Add New Employee
        </Link>
      </div>

      {error && (
        <Alert
          type="error"
          message={error}
          onClose={() => window.location.reload()}
        />
      )}

      {deleteError && (
        <Alert
          type="error"
          message={deleteError}
          onClose={() => setDeleteError(null)}
        />
      )}

      {deleteSuccess && (
        <Alert
          type="success"
          message="Employee deleted successfully!"
        />
      )}

      <Modal
        title="Confirm Delete"
        message="Are you sure you want to delete this employee? This action cannot be undone."
        isOpen={showDeleteModal}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />

      <EmployeeList
        employees={employees}
        onDelete={handleDeleteClick}
        isLoading={loading}
      />
    </div>
  );
}
