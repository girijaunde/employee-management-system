function EmployeeList({
  employees,
  searchKeyword,
  onSearchChange,
  onSearchSubmit,
  onResetSearch,
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white d-flex flex-wrap justify-content-between align-items-center gap-2">
        <h5 className="mb-0">Employees ({employees.length})</h5>
        <form className="d-flex gap-2" onSubmit={onSearchSubmit}>
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Search by name, code, email..."
            value={searchKeyword}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{ minWidth: '220px' }}
          />
          <button type="submit" className="btn btn-sm btn-info text-white">
            Search
          </button>
          <button type="button" className="btn btn-sm btn-outline-light" onClick={onResetSearch}>
            Clear
          </button>
        </form>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="9" className="text-center py-4 text-muted">
                  No employees found.
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp.employeeId}>
                  <td>{emp.employeeCode}</td>
                  <td>{`${emp.firstName} ${emp.lastName}`}</td>
                  <td>{emp.email}</td>
                  <td>{emp.mobileNumber}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>₹{Number(emp.salary).toLocaleString()}</td>
                  <td>
                    <span className={`badge ${emp.isActive ? 'bg-success' : 'bg-secondary'}`}>
                      {emp.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-1">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => onEdit(emp)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-warning"
                        onClick={() => onToggleStatus(emp.employeeId)}
                      >
                        {emp.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDelete(emp.employeeId)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeList;