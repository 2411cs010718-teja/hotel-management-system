import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FaMoneyBillWave, FaCalendarCheck, FaBed, FaUsers } from 'react-icons/fa';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(res => setStats(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const getStatusClass = (status) => {
    const map = { CONFIRMED: 'status-confirmed', PENDING: 'status-pending', CANCELLED: 'status-cancelled', COMPLETED: 'status-completed' };
    return map[status] || '';
  };

  return (
    <div className="admin-dashboard-layout">
      <Sidebar />
      <main className="admin-dashboard-main">
        <div className="admin-page-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back — here's an overview of the hotel's performance.</p>
          </div>
        </div>

        {loading ? (
          <div className="dash-loading"><div className="spinner"></div></div>
        ) : stats ? (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon-wrapper stat-icon-gold"><FaMoneyBillWave /></div>
                <div>
                  <strong>${stats.totalRevenue?.toFixed(0) || 0}</strong>
                  <span>Total Revenue</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper stat-icon-blue"><FaCalendarCheck /></div>
                <div>
                  <strong>{stats.activeBookings || 0}</strong>
                  <span>Active Bookings</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper stat-icon-green"><FaUsers /></div>
                <div>
                  <strong>{stats.customerCount || 0}</strong>
                  <span>Total Customers</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper stat-icon-red"><FaBed /></div>
                <div>
                  <strong>{stats.occupancyRate?.toFixed(0) || 0}%</strong>
                  <span>Occupancy Rate</span>
                </div>
              </div>
            </div>

            {stats.monthlyRevenue && stats.monthlyRevenue.length > 0 && (
              <div className="data-table-section" style={{ padding: '24px', marginBottom: '24px' }}>
                <h2 style={{ marginBottom: '20px', fontSize: '18px' }}>Monthly Revenue</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={stats.monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                    <XAxis dataKey="month" stroke="var(--text-light)" />
                    <YAxis stroke="var(--text-light)" />
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }} />
                    <Line type="monotone" dataKey="revenue" stroke="var(--accent-gold)" strokeWidth={2} dot={{ fill: 'var(--accent-gold)', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {stats.recentBookings && stats.recentBookings.length > 0 && (
              <div className="data-table-section">
                <div className="table-section-header">
                  <h2>Recent Bookings</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Check In</th>
                        <th>Check Out</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentBookings.map(b => (
                        <tr key={b.id}>
                          <td>#{b.id}</td>
                          <td>{b.customer?.firstName} {b.customer?.lastName}</td>
                          <td>{b.checkInDate}</td>
                          <td>{b.checkOutDate}</td>
                          <td>${b.netAmount?.toFixed(2)}</td>
                          <td><span className={`status-tag ${getStatusClass(b.status)}`}>{b.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="dash-empty">
            <p>Failed to load dashboard data.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
