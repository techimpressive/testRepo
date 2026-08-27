// src/components/EmployeeManager.js
import React, { useState } from 'react';

const initialEmployees = [
  { id: 1, name: 'Alice', role: 'Developer' },
  { id: 2, name: 'Bob', role: 'Designer' },
];

function EmployeeManager() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [newEmployee, setNewEmployee] = useState({ id: null, name: '', role: '' });
  const [isEditing, setIsEditing] = useState(false);

  // Handle input changes for the form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEmployee({ ...newEmployee, [name]: value });
  };

  // Add a new employee
  const addEmployee = (e) => {
    e.preventDefault();
    if (newEmployee.name && newEmployee.role) {
      const newId = employees.length > 0 ? Math.max(...employees.map(emp => emp.id)) + 1 : 1;
      setEmployees([...employees, { ...newEmployee, id: newId }]);
      setNewEmployee({ id: null, name: '', role: '' }); // Clear form
    }
  };

  // Start editing an employee
  const editEmployee = (employee) => {
    setIsEditing(true);
    setNewEmployee({ ...employee });
  };

  // Update an existing employee
  const updateEmployee = (e) => {
    e.preventDefault();
    if (newEmployee.name && newEmployee.role) {
      const updatedEmployees = employees.map((emp) =>
        emp.id === newEmployee.id ? newEmployee : emp
      );
      setEmployees(updatedEmployees);
      setIsEditing(false);
      setNewEmployee({ id: null, name: '', role: '' }); // Clear form
    }
  };

  // Delete an employee
  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="employee-manager">
      <h1>Employee Management</h1>
      <form onSubmit={isEditing ? updateEmployee : addEmployee}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newEmployee.name}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="role"
          placeholder="Role"
          value={newEmployee.role}
          onChange={handleInputChange}
        />
        <button type="submit">{isEditing ? 'Update Employee' : 'Add Employee'}</button>
        {isEditing && <button type="button" onClick={() => { setIsEditing(false); setNewEmployee({ id: null, name: '', role: '' }); }}>Cancel</button>}
      </form>

      <h2>Employee List</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(employee => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.role}</td>
              <td>
                <button onClick={() => editEmployee(employee)}>Edit</button>
                <button onClick={() => deleteEmployee(employee.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeManager;