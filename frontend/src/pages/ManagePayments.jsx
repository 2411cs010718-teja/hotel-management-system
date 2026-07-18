import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FaCreditCard, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import './Dashboard.css';

const ManagePayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/admin/payments')
      .then(res => setPayments(res.data))
      .catch(err => {
        console.error(err);
        setError('Failed to fetch payments');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-dashboard-layout">
      <Sidebar />
      <main className="admin-dashboard-main">
        <div className="admin-page-header">
          <div>
            <h1>Manage Payments</h1>
            <p>View all room booking financial transactions and statuses</p>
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
                    <th>Payment ID</th>
                    <th>Booking ID</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Transaction ID</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map(p => (
                    <tr key={p.id}>
                      <td><strong>#{p.id}</strong></td>
                      <td>#{p.bookingId}</td>
                      <td><strong style={{ color: 'var(--success)' }}>${p.amount?.toFixed(2)}</strong></td>
                      <td>{p.paymentMethod}</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '13px' }}>{p.transactionId || 'N/A'}</td>
                      <td>{p.paymentDate ? new Date(p.paymentDate).toLocaleString() : 'N/A'}</td>
                      <td>
                        <span className={`status-tag ${p.paymentStatus === 'SUCCESS' ? 'status-confirmed' : 'status-pending'}`}>
                          {p.paymentStatus}
                        </span>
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

export default ManagePayments;
