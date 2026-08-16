import employeeService from '../../services/employeeService';
import fetch from 'jest-fetch-mock';

jest.mock('node-fetch', () => require('jest-fetch-mock'));

describe('Employee Service', () => {
  beforeEach(() => {
    fetch.resetMocks();
  });

  it('should fetch all employees', async () => {
    const mockEmployees = [
      { id: 1, name: 'John', email: 'john@example.com', department: 'Eng', salary: 50000 },
      { id: 2, name: 'Jane', email: 'jane@example.com', department: 'HR', salary: 45000 },
    ];

    fetch.mockResponseOnce(JSON.stringify(mockEmployees));

    const result = await employeeService.getAllEmployees();

    expect(result).toEqual(mockEmployees);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('should create an employee', async () => {
    const newEmployee = {
      id: 3,
      name: 'Bob',
      email: 'bob@example.com',
      department: 'Sales',
      salary: 55000,
    };

    fetch.mockResponseOnce(JSON.stringify(newEmployee), { status: 201 });

    const employeeData = {
      name: 'Bob',
      email: 'bob@example.com',
      department: 'Sales',
      salary: 55000,
    };

    const result = await employeeService.createEmployee(employeeData);

    expect(result).toEqual(newEmployee);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('should handle error when creating employee', async () => {
    fetch.mockRejectOnce(new Error('Network error'));

    const employeeData = {
      name: 'Bob',
      email: 'bob@example.com',
      department: 'Sales',
      salary: 55000,
    };

    await expect(employeeService.createEmployee(employeeData)).rejects.toThrow();
  });

  it('should update an employee', async () => {
    const updatedEmployee = {
      id: 1,
      name: 'John Updated',
      email: 'john@example.com',
      department: 'Management',
      salary: 60000,
    };

    fetch.mockResponseOnce(JSON.stringify(updatedEmployee));

    const result = await employeeService.updateEmployee(1, {
      name: 'John Updated',
      department: 'Management',
      salary: 60000,
    });

    expect(result).toEqual(updatedEmployee);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('should delete an employee', async () => {
    fetch.mockResponseOnce('', { status: 204 });

    await employeeService.deleteEmployee(1);

    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
