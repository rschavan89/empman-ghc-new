/**
 * Application Constants.
 */

export const EMPLOYEE_FORM_FIELDS = {
  ID: 'id',
  NAME: 'name',
  EMAIL: 'email',
  DEPARTMENT: 'department',
  SALARY: 'salary',
};

export const API_ENDPOINTS = {
  EMPLOYEES: '/api/employees',
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  CONFLICT: 409,
  SERVER_ERROR: 500,
};

export const MESSAGES = {
  EMPLOYEE_CREATED: 'Employee created successfully!',
  EMPLOYEE_UPDATED: 'Employee updated successfully!',
  EMPLOYEE_DELETED: 'Employee deleted successfully!',
  LOAD_ERROR: 'Failed to load employees',
  EMAIL_EXISTS: 'An employee with this email already exists',
  VALIDATION_ERROR: 'Please check your input and try again',
  SERVER_ERROR: 'An unexpected error occurred. Please try again later.',
};
