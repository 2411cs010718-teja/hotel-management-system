import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaHotel } from 'react-icons/fa';
import './Login.css';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '', password: '', confirmPassword: '',
    email: '', phone: '', firstName: '', lastName: '',
    gender: '', address: '', documentType: '', documentNumber: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      await register({
        username: form.username,
        password: form.password,
        email: form.email,
        phone: form.phone,
        firstName: form.firstName,
        lastName: form.lastName,
        gender: form.gender,
        address: form.address,
        documentType: form.documentType,
        documentNumber: form.documentNumber,
        role: 'ROLE_CUSTOMER'
      });
      navigate('/login?registered=true');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-hero"></div>

      <div className="auth-form-wrapper" style={{ overflowY: 'auto', alignItems: 'flex-start', paddingTop: '40px' }}>
        <div className="auth-card">
          <div className="auth-logo">
            <FaHotel className="auth-logo-icon" />
            <h2>Grand <span className="text-gold">Deluxe</span></h2>
          </div>

          <h3 className="auth-title">Create Account</h3>
          <p className="auth-subtitle">Join us for a luxurious experience</p>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-row-two">
              <div className="form-group">
                <label className="form-label">First Name *</label>
                <input type="text" name="firstName" className="form-control" value={form.firstName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name *</label>
                <input type="text" name="lastName" className="form-control" value={form.lastName} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row-two">
              <div className="form-group">
                <label className="form-label">Username *</label>
                <input type="text" name="username" className="form-control" value={form.username} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row-two">
              <div className="form-group">
                <label className="form-label">Password *</label>
                <input type="password" name="password" className="form-control" value={form.password} onChange={handleChange} required minLength={6} />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password *</label>
                <input type="password" name="confirmPassword" className="form-control" value={form.confirmPassword} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row-two">
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input type="tel" name="phone" className="form-control" value={form.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select name="gender" className="form-control" value={form.gender} onChange={handleChange}>
                  <option value="">Select</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row-two">
              <div className="form-group">
                <label className="form-label">Document Type</label>
                <select name="documentType" className="form-control" value={form.documentType} onChange={handleChange}>
                  <option value="">Select ID Type</option>
                  <option value="PASSPORT">Passport</option>
                  <option value="NATIONAL_ID">National ID</option>
                  <option value="DRIVERS_LICENSE">Driver's License</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Document Number</label>
                <input type="text" name="documentNumber" className="form-control" value={form.documentNumber} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Address</label>
              <input type="text" name="address" className="form-control" value={form.address} onChange={handleChange} />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-alt-links">
            <p>Already have an account? <Link to="/login" className="link-gold">Sign In</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
