import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EmployeeForm } from '../../components/Employee/EmployeeForm';

describe('EmployeeForm Component', () => {
  it('should render form with all fields', () => {
    const mockSubmit = jest.fn();
    render(<EmployeeForm onSubmit={mockSubmit} isLoading={false} />);

    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Department')).toBeInTheDocument();
    expect(screen.getByLabelText('Salary')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save employee/i })).toBeInTheDocument();
  });

  it('should show validation error for empty name', async () => {
    const mockSubmit = jest.fn();
    render(<EmployeeForm onSubmit={mockSubmit} isLoading={false} />);

    const emailInput = screen.getByLabelText('Email');
    await userEvent.type(emailInput, 'test@example.com');

    const departmentInput = screen.getByLabelText('Department');
    await userEvent.type(departmentInput, 'Engineering');

    const salaryInput = screen.getByLabelText('Salary');
    await userEvent.type(salaryInput, '50000');

    const submitButton = screen.getByRole('button', { name: /save employee/i });
    await userEvent.click(submitButton);

    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it('should show validation error for invalid email', async () => {
    const mockSubmit = jest.fn();
    render(<EmployeeForm onSubmit={mockSubmit} isLoading={false} />);

    const nameInput = screen.getByLabelText('Name');
    await userEvent.type(nameInput, 'John Doe');

    const emailInput = screen.getByLabelText('Email');
    await userEvent.type(emailInput, 'invalid-email');

    const departmentInput = screen.getByLabelText('Department');
    await userEvent.type(departmentInput, 'Engineering');

    const salaryInput = screen.getByLabelText('Salary');
    await userEvent.type(salaryInput, '50000');

    const submitButton = screen.getByRole('button', { name: /save employee/i });
    await userEvent.click(submitButton);

    expect(screen.getByText(/enter a valid email/i)).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it('should submit form with valid data', async () => {
    const mockSubmit = jest.fn();
    render(<EmployeeForm onSubmit={mockSubmit} isLoading={false} />);

    const nameInput = screen.getByLabelText('Name');
    await userEvent.type(nameInput, 'John Doe');

    const emailInput = screen.getByLabelText('Email');
    await userEvent.type(emailInput, 'john@example.com');

    const departmentInput = screen.getByLabelText('Department');
    await userEvent.type(departmentInput, 'Engineering');

    const salaryInput = screen.getByLabelText('Salary');
    await userEvent.type(salaryInput, '50000');

    const submitButton = screen.getByRole('button', { name: /save employee/i });
    await userEvent.click(submitButton);

    expect(mockSubmit).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'john@example.com',
      department: 'Engineering',
      salary: 50000,
    });
  });

  it('should disable submit button when loading', () => {
    const mockSubmit = jest.fn();
    render(<EmployeeForm onSubmit={mockSubmit} isLoading={true} />);

    const submitButton = screen.getByRole('button', { name: /saving/i });
    expect(submitButton).toBeDisabled();
  });
});
