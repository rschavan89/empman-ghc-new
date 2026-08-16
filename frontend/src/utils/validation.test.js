import validation from '../../utils/validation';

describe('Validation Utilities', () => {
  it('should validate correct email', () => {
    expect(validation.isValidEmail('test@example.com')).toBe(true);
    expect(validation.isValidEmail('user.name@domain.co.uk')).toBe(true);
  });

  it('should reject invalid email', () => {
    expect(validation.isValidEmail('invalid-email')).toBe(false);
    expect(validation.isValidEmail('test@')).toBe(false);
    expect(validation.isValidEmail('@example.com')).toBe(false);
  });

  it('should validate name', () => {
    expect(validation.isValidName('John Doe')).toBe(true);
    expect(validation.isValidName('   ')).toBe(false);
    expect(validation.isValidName('')).toBe(false);
  });

  it('should validate department', () => {
    expect(validation.isValidDepartment('Engineering')).toBe(true);
    expect(validation.isValidDepartment('   ')).toBe(false);
    expect(validation.isValidDepartment('')).toBe(false);
  });

  it('should validate salary', () => {
    expect(validation.isValidSalary(50000)).toBe(true);
    expect(validation.isValidSalary('50000')).toBe(true);
    expect(validation.isValidSalary(0)).toBe(false);
    expect(validation.isValidSalary(-5000)).toBe(false);
    expect(validation.isValidSalary('invalid')).toBe(false);
  });

  it('should validate complete employee object', () => {
    const validEmployee = {
      name: 'John Doe',
      email: 'john@example.com',
      department: 'Engineering',
      salary: 50000,
    };

    const result = validation.validateEmployee(validEmployee);
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('should return errors for invalid employee', () => {
    const invalidEmployee = {
      name: '',
      email: 'invalid',
      department: '',
      salary: -100,
    };

    const result = validation.validateEmployee(invalidEmployee);
    expect(result.isValid).toBe(false);
    expect(Object.keys(result.errors).length).toBeGreaterThan(0);
  });
});
