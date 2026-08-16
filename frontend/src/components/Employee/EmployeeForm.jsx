import React, { useEffect } from 'react';
import { useForm } from '../../hooks/useForm';
import { Button } from '../Layout/Header';
import '../styles/components.css';

/**
 * EmployeeForm Component - Form for adding/editing employees.
 */
export function EmployeeForm({ initialEmployee, onSubmit, isLoading }) {
  const initialValues = initialEmployee || {
    name: '',
    email: '',
    department: '',
    salary: '',
  };

  const form = useForm(initialValues);

  useEffect(() => {
    if (initialEmployee) {
      form.setFormValues(initialEmployee);
    }
  }, [initialEmployee]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.validate()) {
      onSubmit({
        name: form.values.name,
        email: form.values.email,
        department: form.values.department,
        salary: parseFloat(form.values.salary),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          name="name"
          value={form.values.name}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="Enter employee name"
          className={form.errors.name && form.touched.name ? 'input-error' : ''}
        />
        {form.errors.name && form.touched.name && (
          <span className="error-message">{form.errors.name}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={form.values.email}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="Enter email address"
          className={form.errors.email && form.touched.email ? 'input-error' : ''}
        />
        {form.errors.email && form.touched.email && (
          <span className="error-message">{form.errors.email}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input
          id="department"
          type="text"
          name="department"
          value={form.values.department}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="Enter department"
          className={form.errors.department && form.touched.department ? 'input-error' : ''}
        />
        {form.errors.department && form.touched.department && (
          <span className="error-message">{form.errors.department}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="salary">Salary</label>
        <input
          id="salary"
          type="number"
          name="salary"
          value={form.values.salary}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="Enter salary"
          step="0.01"
          min="0"
          className={form.errors.salary && form.touched.salary ? 'input-error' : ''}
        />
        {form.errors.salary && form.touched.salary && (
          <span className="error-message">{form.errors.salary}</span>
        )}
      </div>

      <div className="form-actions">
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Save Employee'}
        </Button>
      </div>
    </form>
  );
}
