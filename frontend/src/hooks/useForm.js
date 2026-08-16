import { useState, useCallback } from 'react';
import validation from '../utils/validation';

/**
 * useForm - Custom hook for managing form state and validation.
 */
export function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  /**
   * Handle input change.
   */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  }, []);

  /**
   * Handle field blur for touched tracking.
   */
  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((prevTouched) => ({
      ...prevTouched,
      [name]: true,
    }));

    // Validate field on blur
    validateField(name, values[name]);
  }, [values]);

  /**
   * Validate a single field.
   */
  const validateField = useCallback((fieldName, value) => {
    const newErrors = { ...errors };

    switch (fieldName) {
      case 'name':
        if (!validation.isValidName(value)) {
          newErrors.name = 'Name is required';
        } else {
          delete newErrors.name;
        }
        break;
      case 'email':
        if (!validation.isValidEmail(value)) {
          newErrors.email = 'Please enter a valid email';
        } else {
          delete newErrors.email;
        }
        break;
      case 'department':
        if (!validation.isValidDepartment(value)) {
          newErrors.department = 'Department is required';
        } else {
          delete newErrors.department;
        }
        break;
      case 'salary':
        if (!validation.isValidSalary(value)) {
          newErrors.salary = 'Salary must be a positive number';
        } else {
          delete newErrors.salary;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return newErrors;
  }, [errors]);

  /**
   * Validate entire form.
   */
  const validate = useCallback(() => {
    const result = validation.validateEmployee(values);
    setErrors(result.errors);
    return result.isValid;
  }, [values]);

  /**
   * Reset form to initial values.
   */
  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  /**
   * Set form values.
   */
  const setFormValues = useCallback((newValues) => {
    setValues(newValues);
  }, []);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validate,
    validateField,
    reset,
    setFormValues,
  };
}
