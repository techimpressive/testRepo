// src/components/EmployeeManager.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import EmployeeManager from './EmployeeManager';

describe('EmployeeManager Component', () => {
  // Test 1: Initial rendering of the component
  test('renders the component with initial employees', () => {
    render(<EmployeeManager />);
    expect(screen.getByText('Employee Management')).toBeInTheDocument();
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  // Test 2: Adding a new employee
  test('adds a new employee to the list', () => {
    render(<EmployeeManager />);
    const nameInput = screen.getByPlaceholderText('Name');
    const roleInput = screen.getByPlaceholderText('Role');
    const addButton = screen.getByText('Add Employee');

    fireEvent.change(nameInput, { target: { value: 'Charlie' } });
    fireEvent.change(roleInput, { target: { value: 'Manager' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Charlie')).toBeInTheDocument();
    expect(screen.getByText('Manager')).toBeInTheDocument();
  });

  // Test 3: Updating an existing employee
  test('updates an existing employee', () => {
    render(<EmployeeManager />);
    const editButton = screen.getAllByText('Edit')[0];
    fireEvent.click(editButton);

    const nameInput = screen.getByPlaceholderText('Name');
    const updateButton = screen.getByText('Update Employee');
    
    fireEvent.change(nameInput, { target: { value: 'Alice Smith' } });
    fireEvent.click(updateButton);

    expect(screen.getByText('Alice Smith')).toBeInTheDocument();
    expect(screen.queryByText('Alice')).not.toBeInTheDocument();
  });

  // Test 4: Deleting an employee
  test('deletes an employee from the list', () => {
    render(<EmployeeManager />);
    const deleteButton = screen.getAllByText('Delete')[0];
    fireEvent.click(deleteButton);

    expect(screen.queryByText('Alice')).not.toBeInTheDocument();
  });
});