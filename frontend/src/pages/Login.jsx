import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaHotel, FaEye, FaEyeSlash } from 'react-icons/fa';
import './Login.css';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '', rememberMe: false });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const userData = await login(form.username, form.password, form.rememberMe);
      const role = userData.roles?.[0];
      if (role === 'ROLE_ADMIN') navigate('/admin');
      else if (role === 'ROLE_RECEPTIONIST') navigate('/receptionist');
      else navigate('/customer');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-hero">
        <div className="auth-hero-overlay"></div>
      </div>

      <div className="auth-form-wrapper">
        <div className="auth-card">
          <div className="auth-logo">
            <FaHotel className="auth-logo-icon" />
            <h2>Grand <span className="text-gold">Deluxe</span></h2>
          </div>

          <h3 className="auth-title">Welcome Back</h3>
          <p className="auth-subtitle">Sign in to your account to continue</p>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter username"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
                autoFocus
              />
            </div>

            <div className="form-group password-field-wrapper">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button type="button" className="eye-toggle" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div className="auth-options">
              <label className="remember-me">
                <input type="checkbox" checked={form.rememberMe}
                  onChange={(e) => setForm({ ...form, rememberMe: e.target.checked })} />
                <span>Remember me</span>
              </label>
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="auth-alt-links">
            <p>Don't have an account? <Link to="/register" className="link-gold">Create Account</Link></p>
          </div>

          <div className="demo-credentials">
            <p className="demo-title">Demo Credentials</p>
            <div className="demo-grid">
              <div className="demo-item" onClick={() => setForm({ username: 'admin', password: 'admin123', rememberMe: false })}>
                <strong>Admin</strong>
                <span>admin / admin123</span>
              </div>
              <div className="demo-item" onClick={() => setForm({ username: 'john.doe', password: 'customer123', rememberMe: false })}>
                <strong>Customer</strong>
                <span>john.doe / customer123</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
