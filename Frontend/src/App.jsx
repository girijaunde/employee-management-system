import { useEffect, useState } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import {
  getAllEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
  toggleEmployeeStatus,
} from './services/employeeService';

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  const loadEmployees = async () => {
    try {
      const res = await getAllEmployees();
      setEmployees(res.data);
    } catch {
      setMessage({ type: 'danger', text: 'Failed to load employees. Check if backend is running.' });
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleFormSubmit = async (employeeData) => {
    setMessage({ type: '', text: '' });
    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee.employeeId, employeeData);
        setMessage({ type: 'success', text: 'Employee updated successfully!' });
        setEditingEmployee(null);
      } else {
        await createEmployee(employeeData);
        setMessage({ type: 'success', text: 'Employee created successfully!' });
      }
      loadEmployees();
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Error saving employee. Please check inputs.';
      setMessage({ type: 'danger', text: errorMsg });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await deleteEmployee(id);
      setMessage({ type: 'success', text: 'Employee deleted successfully!' });
      loadEmployees();
    } catch {
      setMessage({ type: 'danger', text: 'Failed to delete employee.' });
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      await toggleEmployeeStatus(id);
      setMessage({ type: 'success', text: 'Employee status updated!' });
      loadEmployees();
    } catch {
      setMessage({ type: 'danger', text: 'Failed to update status.' });
    }
  };

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (!searchKeyword.trim()) {
      loadEmployees();
      return;
    }
    try {
      const res = await searchEmployees(searchKeyword.trim());
      setEmployees(res.data);
    } catch {
      setMessage({ type: 'danger', text: 'Search failed.' });
    }
  };

  const handleResetSearch = () => {
    setSearchKeyword('');
    loadEmployees();
  };

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Employee Management System</h2>

      {message.text && (
        <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
          {message.text}
          <button
            type="button"
            className="btn-close"
            onClick={() => setMessage({ type: '', text: '' })}
          />
        </div>
      )}

      <EmployeeForm
        onSubmit={handleFormSubmit}
        editingEmployee={editingEmployee}
        onCancelEdit={() => setEditingEmployee(null)}
      />

      <EmployeeList
        employees={employees}
        searchKeyword={searchKeyword}
        onSearchChange={setSearchKeyword}
        onSearchSubmit={handleSearchSubmit}
        onResetSearch={handleResetSearch}
        onEdit={setEditingEmployee}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
}

export default App;