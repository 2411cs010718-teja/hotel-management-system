import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import './Dashboard.css';

const ManageCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/customers')
      .then(res => setCustomers(res.data))
      .catch(err => {
        console.error(err);
        setError('Failed to fetch customers');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-dashboard-layout">
      <Sidebar />
      <main className="admin-dashboard-main">
        <div className="admin-page-header">
          <div>
            <h1>Manage Customers</h1>
            <p>View registered hotel guests and their profiles</p>
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
          <div className="dash-loading"><div className="spinner"></div></div>
        ) : (
          <div className="data-table-section">
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Document</th>
                    <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map(c => (
                    <tr key={c.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--accent-gold-light)', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContext: 'center', fontSize: '13px', fontWeight: 600, paddingLeft: '11px' }}>
                            {c.firstName?.[0]}{c.lastName?.[0]}
                          </div>
                          <strong>{c.firstName} {c.lastName}</strong>
                        </div>
                      </td>
                      <td>{c.user?.username}</td>
                      <td><div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaEnvelope style={{ color: 'var(--text-light)' }} /> {c.user?.email}</div></td>
                      <td><div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaPhone style={{ color: 'var(--text-light)' }} /> {c.user?.phone || 'N/A'}</div></td>
                      <td>
                        {c.documentType || 'N/A'}
                        <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>{c.documentNumber}</div>
                      </td>
                      <td><div style={{ display: 'flex', alignItems: 'center', gap: '6px', maxWidth: '240px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}><FaMapMarkerAlt style={{ color: 'var(--text-light)' }} /> {c.address || 'N/A'}</div></td>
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

export default ManageCustomers;
