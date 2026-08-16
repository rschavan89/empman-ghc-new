import React from 'react';
import { EmployeeActions } from './EmployeeActions';
import '../styles/components.css';

/**
 * EmployeeList Component - Display all employees in a table.
 */
export function EmployeeList({ employees, onDelete, isLoading }) {
  if (isLoading) {
    return <div className="loading">Loading employees...</div>;
  }

  if (!employees || employees.length === 0) {
    return <div className="empty-state">No employees found. Add one to get started!</div>;
  }

  return (
    <div className="employee-list-container">
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id} className="employee-row">
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.department}</td>
              <td>${employee.salary.toFixed(2)}</td>
              <td>
                <EmployeeActions
                  employeeId={employee.id}
                  onDelete={onDelete}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
