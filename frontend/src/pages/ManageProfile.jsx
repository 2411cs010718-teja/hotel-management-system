import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard, FaCheck } from 'react-icons/fa';
import './Dashboard.css';

const ManageProfile = () => {
  const { user, isAdmin, isReceptionist } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    firstName: '', lastName: '', address: '', documentType: '', documentNumber: '', gender: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      if (isAdmin() || isReceptionist()) {
        // Staff user - mock or read user stats since employee table holds extra data
        // For simplicity, display standard user details
        setProfile({
          firstName: user.username,
          lastName: '(Staff)',
          user: user
        });
      } else {
        const res = await api.get('/customers/profile');
        setProfile(res.data);
        setForm({
          firstName: res.data.firstName || '',
          lastName: res.data.lastName || '',
          address: res.data.address || '',
          documentType: res.data.documentType || '',
          documentNumber: res.data.documentNumber || '',
          gender: res.data.gender || ''
        });
      }
    } catch (err) {
      console.error(err);
      setError('Failed to fetch profile details');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    try {
      const payload = {
        ...profile,
        firstName: form.firstName,
        lastName: form.lastName,
        address: form.address,
        documentType: form.documentType,
        documentNumber: form.documentNumber,
        gender: form.gender
      };
      await api.put('/customers/profile', payload);
      setSuccess('Profile updated successfully');
      fetchProfile();
    } catch (err) {
      setError('Failed to update profile');
    }
  };

  return (
    <div className="admin-dashboard-layout">
      {(isAdmin() || isReceptionist()) && <Sidebar />}
      <main className="admin-dashboard-main" style={{ marginLeft: (isAdmin() || isReceptionist()) ? 'var(--sidebar-width)' : '0', padding: '40px 20px' }}>
        <div className="admin-page-header">
          <div>
            <h1>My Profile</h1>
            <p>Manage and update your personal credentials and hotel records</p>
          </div>
        </div>

        {success && <div className="alert alert-success">{success}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
          <div className="dash-loading"><div className="spinner"></div></div>
        ) : profile ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px', alignItems: 'start' }}>
            {/* Left: Info Card */}
            <div className="booking-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--accent-gold)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px' }}>
                  <FaUser />
                </div>
                <h3>{profile.firstName} {profile.lastName}</h3>
                <span className="status-tag status-confirmed">{user.roles?.[0]?.replace('ROLE_', '')}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FaEnvelope style={{ color: 'var(--accent-gold)' }} /> {profile.user?.email}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FaPhone style={{ color: 'var(--accent-gold)' }} /> {profile.user?.phone || 'N/A'}</div>
                {(isAdmin() || isReceptionist()) ? null : (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FaIdCard style={{ color: 'var(--accent-gold)' }} /> {profile.documentType || 'N/A'} ({profile.documentNumber || 'N/A'})</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FaMapMarkerAlt style={{ color: 'var(--accent-gold)' }} /> {profile.address || 'N/A'}</div>
                  </>
                )}
              </div>
            </div>

            {/* Right: Update Form (only for customer since staff updates are managed by system administrator) */}
            {!(isAdmin() || isReceptionist()) ? (
              <div className="booking-card" style={{ padding: '24px' }}>
                <h2>Edit Personal Information</h2>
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
                      <label className="form-label">ID Document Type</label>
                      <select className="form-control" value={form.documentType} onChange={e => setForm({...form, documentType: e.target.value})}>
                        <option value="">Select ID Type</option>
                        <option value="PASSPORT">Passport</option>
                        <option value="NATIONAL_ID">National ID</option>
                        <option value="DRIVERS_LICENSE">Driver's License</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">ID Document Number</label>
                      <input type="text" className="form-control" value={form.documentNumber} onChange={e => setForm({...form, documentNumber: e.target.value})} />
                    </div>
                  </div>

                  <div className="form-row-two">
                    <div className="form-group">
                      <label className="form-label">Gender</label>
                      <select className="form-control" value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}>
                        <option value="">Select Gender</option>
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="OTHER">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Address</label>
                      <input type="text" className="form-control" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>
                    <FaCheck style={{ marginRight: '8px' }} /> Save Profile
                  </button>
                </form>
              </div>
            ) : (
              <div className="booking-card" style={{ padding: '24px' }}>
                <h2>System Administration Mode</h2>
                <p style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>Staff account information is secured. To update system permissions, roles, or compensation, please contact the main Database Administrator.</p>
              </div>
            )}
          </div>
        ) : (
          <div>Failed to load profile.</div>
        )}
      </main>
    </div>
  );
};

export default ManageProfile;
