import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import './Dashboard.css';

const AdminEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', jobTitle: '', salary: '',
    department: '', username: '', password: '', email: '', phone: '', role: 'ROLE_RECEPTIONIST'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingEmployee) {
        // Update employee (expects EmployeeDTO)
        const payload = {
          id: editingEmployee.id,
          firstName: form.firstName,
          lastName: form.lastName,
          jobTitle: form.jobTitle,
          salary: parseFloat(form.salary),
          department: form.department,
          user: {
            id: editingEmployee.user?.id,
            email: form.email,
            phone: form.phone
          }
        };
        await api.put(`/admin/employees/${editingEmployee.id}`, payload);
        setSuccess('Employee updated successfully');
      } else {
        // Create employee (expects RegisterRequest)
        const payload = {
          username: form.username,
          password: form.password,
          email: form.email,
          phone: form.phone,
          firstName: form.firstName,
          lastName: form.lastName,
          role: form.role,
          jobTitle: form.jobTitle,
          salary: parseFloat(form.salary),
          department: form.department
        };
        await api.post('/admin/employees', payload);
        setSuccess('Employee created successfully');
      }
      setShowForm(false);
      setEditingEmployee(null);
      setForm({
        firstName: '', lastName: '', jobTitle: '', salary: '',
        department: '', username: '', password: '', email: '', phone: '', role: 'ROLE_RECEPTIONIST'
      });
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed');
    }
  };

  const handleEdit = (emp) => {
    setEditingEmployee(emp);
    setForm({
      firstName: emp.firstName,
      lastName: emp.lastName,
      jobTitle: emp.jobTitle,
      salary: emp.salary?.toString() || '',
      department: emp.department || '',
      username: emp.user?.username || '',
      password: '',
      email: emp.user?.email || '',
      phone: emp.user?.phone || '',
      role: emp.user?.role?.name || 'ROLE_RECEPTIONIST'
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await api.delete(`/admin/employees/${id}`);
      setSuccess('Employee deleted successfully');
      fetchEmployees();
    } catch (err) {
      setError('Failed to delete employee');
    }
  };

  return (
    <div className="admin-dashboard-layout">
      <Sidebar />
      <main className="admin-dashboard-main">
        <div className="admin-page-header">
          <div>
            <h1>Manage Staff</h1>
            <p>Administer hotel receptionist and executive staff roles</p>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => {
            setEditingEmployee(null);
            setForm({
              firstName: '', lastName: '', jobTitle: '', salary: '',
              department: '', username: '', password: '', email: '', phone: '', role: 'ROLE_RECEPTIONIST'
            });
            setShowForm(!showForm);
          }}>
            {showForm ? <><FaTimes /> Close Form</> : <><FaPlus /> Add Staff</>}
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {showForm && (
          <div className="data-table-section" style={{ padding: '24px', marginBottom: '30px' }}>
            <h2>{editingEmployee ? 'Edit Staff Details' : 'Add New Staff Account'}</h2>
            <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label">First Name *</label>
                  <input type="text" className="form-control" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name *</label>
                  <input type="text" className="form-control" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} required />
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label">Job Title</label>
                  <input type="text" className="form-control" value={form.jobTitle} onChange={e => setForm({...form, jobTitle: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Salary ($)</label>
                  <input type="number" className="form-control" value={form.salary} onChange={e => setForm({...form, salary: e.target.value})} required />
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <input type="text" className="form-control" value={form.department} onChange={e => setForm({...form, department: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Role</label>
                  <select className="form-control" value={form.role} onChange={e => setForm({...form, role: e.target.value})} disabled={!!editingEmployee}>
                    <option value="ROLE_RECEPTIONIST">Receptionist</option>
                    <option value="ROLE_ADMIN">Administrator</option>
                  </select>
                </div>
              </div>

              {!editingEmployee && (
                <div className="form-row-two">
                  <div className="form-group">
                    <label className="form-label">Username *</label>
                    <input type="text" className="form-control" value={form.username} onChange={e => setForm({...form, username: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Password *</label>
                    <input type="password" className="form-control" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
                  </div>
                </div>
              )}

              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input type="email" className="form-control" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-control" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '20px' }}>
                <FaCheck style={{ marginRight: '8px' }} /> {editingEmployee ? 'Update Staff' : 'Register Staff'}
              </button>
            </form>
          </div>
        )}

        {loading ? (
          <div className="dash-loading"><div className="spinner"></div></div>
        ) : (
          <div className="data-table-section">
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Job Title</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map(emp => (
                    <tr key={emp.id}>
                      <td><strong>{emp.firstName} {emp.lastName}</strong></td>
                      <td>{emp.jobTitle}</td>
                      <td>{emp.department}</td>
                      <td>${emp.salary?.toLocaleString()}</td>
                      <td>{emp.user?.email}</td>
                      <td>
                        <span className={`status-tag ${emp.user?.role?.name === 'ROLE_ADMIN' ? 'status-confirmed' : 'status-completed'}`}>
                          {emp.user?.role?.name?.replace('ROLE_', '')}
                        </span>
                      </td>
                      <td>
                        <button className="btn-action btn-review" onClick={() => handleEdit(emp)} style={{ marginRight: '8px' }}><FaEdit /> Edit</button>
                        <button className="btn-action btn-cancel" onClick={() => handleDelete(emp.id)}><FaTrash /> Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminEmployees;
