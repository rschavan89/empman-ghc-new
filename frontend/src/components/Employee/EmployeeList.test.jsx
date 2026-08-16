import { render, screen } from '@testing-library/react';
import { EmployeeList } from '../../components/Employee/EmployeeList';
import { BrowserRouter } from 'react-router-dom';

const mockEmployees = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    department: 'Engineering',
    salary: 50000,
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    department: 'HR',
    salary: 45000,
  },
];

describe('EmployeeList Component', () => {
  it('should render employee list with data', () => {
    const mockDelete = jest.fn();
    render(
      <BrowserRouter>
        <EmployeeList employees={mockEmployees} onDelete={mockDelete} isLoading={false} />
      </BrowserRouter>
    );

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('jane@example.com')).toBeInTheDocument();
    expect(screen.getByText('Engineering')).toBeInTheDocument();
    expect(screen.getByText('$50000.00')).toBeInTheDocument();
  });

  it('should render empty state when no employees', () => {
    const mockDelete = jest.fn();
    render(
      <BrowserRouter>
        <EmployeeList employees={[]} onDelete={mockDelete} isLoading={false} />
      </BrowserRouter>
    );

    expect(screen.getByText(/no employees found/i)).toBeInTheDocument();
  });

  it('should show loading state', () => {
    const mockDelete = jest.fn();
    render(
      <BrowserRouter>
        <EmployeeList employees={[]} onDelete={mockDelete} isLoading={true} />
      </BrowserRouter>
    );

    expect(screen.getByText(/loading employees/i)).toBeInTheDocument();
  });

  it('should render all columns in table', () => {
    const mockDelete = jest.fn();
    render(
      <BrowserRouter>
        <EmployeeList employees={mockEmployees} onDelete={mockDelete} isLoading={false} />
      </BrowserRouter>
    );

    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Department')).toBeInTheDocument();
    expect(screen.getByText('Salary')).toBeInTheDocument();
    expect(screen.getByText('Actions')).toBeInTheDocument();
  });
});
