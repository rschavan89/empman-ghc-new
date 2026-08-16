import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages.css';

/**
 * HomePage - Welcome page with navigation.
 */
export function HomePage() {
  return (
    <div className="page">
      <div className="home-content">
        <h2>Welcome to Employee Management System</h2>
        <p className="subtitle">
          Manage your employee records efficiently. View, add, edit, and delete employee information.
        </p>

        <div className="home-actions">
          <Link to="/employees" className="btn btn-primary btn-lg">
            View Employees
          </Link>
          <Link to="/add" className="btn btn-success btn-lg">
            Add New Employee
          </Link>
        </div>

        <div className="features">
          <h3>Features</h3>
          <ul>
            <li>✓ View all employees</li>
            <li>✓ Add new employees</li>
            <li>✓ Edit employee details</li>
            <li>✓ Delete employees</li>
            <li>✓ Email uniqueness validation</li>
            <li>✓ Real-time form validation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
