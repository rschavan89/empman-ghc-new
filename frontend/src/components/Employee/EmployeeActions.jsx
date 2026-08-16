import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/components.css';

/**
 * EmployeeActions Component - Action buttons for employee records.
 */
export function EmployeeActions({ employeeId, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="employee-actions">
      <button
        className="btn btn-sm btn-primary"
        onClick={() => navigate(`/edit/${employeeId}`)}
      >
        Edit
      </button>
      <button
        className="btn btn-sm btn-danger"
        onClick={() => onDelete(employeeId)}
      >
        Delete
      </button>
    </div>
  );
}
