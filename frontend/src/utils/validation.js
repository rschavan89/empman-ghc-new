/**
 * Validation Utilities - Client-side validation for employee data.
 */

const validation = {
  /**
   * Validate email format.
   * @param {string} email - Email to validate
   * @returns {boolean} True if valid email format
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate employee name.
   * @param {string} name - Name to validate
   * @returns {boolean} True if name is not empty
   */
  isValidName(name) {
    return name && name.trim().length > 0;
  },

  /**
   * Validate department.
   * @param {string} department - Department to validate
   * @returns {boolean} True if department is not empty
   */
  isValidDepartment(department) {
    return department && department.trim().length > 0;
  },

  /**
   * Validate salary.
   * @param {number} salary - Salary to validate
   * @returns {boolean} True if salary is a positive number
   */
  isValidSalary(salary) {
    const salaryNum = parseFloat(salary);
    return !isNaN(salaryNum) && salaryNum > 0;
  },

  /**
   * Validate complete employee data.
   * @param {Object} employee - Employee object with name, email, department, salary
   * @returns {Object} Validation result with isValid flag and errors object
   */
  validateEmployee(employee) {
    const errors = {};

    if (!this.isValidName(employee.name)) {
      errors.name = 'Name is required and cannot be empty';
    }

    if (!this.isValidEmail(employee.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!this.isValidDepartment(employee.department)) {
      errors.department = 'Department is required and cannot be empty';
    }

    if (!this.isValidSalary(employee.salary)) {
      errors.salary = 'Salary must be a positive number';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },
};

export default validation;
