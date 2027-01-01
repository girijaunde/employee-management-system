import { useState, useEffect } from 'react';

const DEPARTMENTS = ['IT', 'HR', 'Finance', 'Sales', 'Operations', 'Marketing'];
const DESIGNATIONS = ['Software Engineer', 'Senior Developer', 'QA Engineer', 'Team Lead', 'HR Executive', 'Manager'];

const INITIAL_FORM = {
  employeeCode: '',
  firstName: '',
  lastName: '',
  email: '',
  mobileNumber: '',
  gender: 'Female',
  dateOfBirth: '',
  department: '',
  designation: '',
  salary: '',
  joiningDate: '',
  address: '',
  isActive: true,
};

function EmployeeForm({ onSubmit, editingEmployee, onCancelEdit }) {
  const [formData, setFormData] = useState(INITIAL_FORM);

  useEffect(() => {
    if (editingEmployee) {
      setFormData({
        ...editingEmployee,
        dateOfBirth: editingEmployee.dateOfBirth ? editingEmployee.dateOfBirth.slice(0, 10) : '',
        joiningDate: editingEmployee.joiningDate ? editingEmployee.joiningDate.slice(0, 10) : '',
        address: editingEmployee.address || '',
      });
    } else {
      setFormData(INITIAL_FORM);
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      salary: Number(formData.salary),
    });
    if (!editingEmployee) {
      setFormData(INITIAL_FORM);
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">{editingEmployee ? 'Update Employee' : 'Register New Employee'}</h5>
        {editingEmployee && (
          <button type="button" className="btn btn-sm btn-light" onClick={onCancelEdit}>
            Cancel Edit
          </button>
        )}
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Employee Code *</label>
              <input
                type="text"
                className="form-control"
                name="employeeCode"
                value={formData.employeeCode}
                onChange={handleChange}
                placeholder="e.g. EMP001"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">First Name *</label>
              <input
                type="text"
                className="form-control"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Last Name *</label>
              <input
                type="text"
                className="form-control"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Mobile Number (10 digits) *</label>
              <input
                type="tel"
                className="form-control"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="9876543210"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label d-block">Gender *</label>
              {['Male', 'Female', 'Other'].map((g) => (
                <div className="form-check form-check-inline" key={g}>
                  <input
                    className="form-check-input"
                    type="radio"
                    name="gender"
                    id={`gender-${g}`}
                    value={g}
                    checked={formData.gender === g}
                    onChange={handleChange}
                    required
                  />
                  <label className="form-check-label" htmlFor={`gender-${g}`}>
                    {g}
                  </label>
                </div>
              ))}
            </div>

            <div className="col-md-3">
              <label className="form-label">Date of Birth *</label>
              <input
                type="date"
                className="form-control"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Department *</label>
              <select
                className="form-select"
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label">Designation *</label>
              <select
                className="form-select"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                required
              >
                <option value="">Select Designation</option>
                {DESIGNATIONS.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label">Salary *</label>
              <input
                type="number"
                className="form-control"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                min="1"
                step="0.01"
                required
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">Joining Date *</label>
              <input
                type="date"
                className="form-control"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-9">
              <label className="form-label">Address (Optional)</label>
              <input
                type="text"
                className="form-control"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="City, State"
              />
            </div>
          </div>

          <div className="mt-3">
            <button type="submit" className="btn btn-primary me-2">
              {editingEmployee ? 'Update Employee' : 'Save Employee'}
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => (editingEmployee ? onCancelEdit() : setFormData(INITIAL_FORM))}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;