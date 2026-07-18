import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FaCalendarCheck, FaHotel, FaStar, FaClock, FaUser } from 'react-icons/fa';
import './Dashboard.css';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/bookings/customer/history')
      .then(res => setBookings(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const getStatusClass = (status) => {
    const map = { CONFIRMED: 'status-confirmed', PENDING: 'status-pending', CANCELLED: 'status-cancelled', COMPLETED: 'status-completed' };
    return map[status] || '';
  };

  return (
    <div className="customer-dashboard">
      <div className="customer-dash-header">
        <div className="container">
          <div className="customer-welcome">
            <div className="customer-avatar"><FaUser /></div>
            <div>
              <h1>Welcome back, {user?.username}</h1>
              <p>Manage your bookings and explore available rooms</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container customer-dash-body">
        <div className="customer-stats">
          <div className="cust-stat-card">
            <FaCalendarCheck className="cust-stat-icon" />
            <div>
              <strong>{bookings.filter(b => b.status === 'CONFIRMED').length}</strong>
              <span>Confirmed Bookings</span>
            </div>
          </div>
          <div className="cust-stat-card">
            <FaClock className="cust-stat-icon" />
            <div>
              <strong>{bookings.filter(b => b.status === 'PENDING').length}</strong>
              <span>Pending Bookings</span>
            </div>
          </div>
          <div className="cust-stat-card">
            <FaHotel className="cust-stat-icon" />
            <div>
              <strong>{bookings.filter(b => b.status === 'COMPLETED').length}</strong>
              <span>Completed Stays</span>
            </div>
          </div>
        </div>

        <div className="dashboard-section">
          <div className="section-top-row">
            <h2>My Bookings</h2>
            <Link to="/rooms" className="btn btn-primary btn-sm">Book New Room</Link>
          </div>

          {loading && <div className="dash-loading"><div className="spinner"></div></div>}

          {!loading && bookings.length === 0 && (
            <div className="dash-empty">
              <FaHotel className="empty-icon" />
              <h3>No bookings yet</h3>
              <p>Discover our luxury rooms and make your first booking</p>
              <Link to="/rooms" className="btn btn-primary">Browse Rooms</Link>
            </div>
          )}

          {!loading && bookings.length > 0 && (
            <div className="bookings-table-wrapper">
              <table className="bookings-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Room</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td>#{b.id}</td>
                      <td>{b.bookingDetails?.[0]?.room?.roomNumber || 'N/A'}</td>
                      <td>{b.checkInDate}</td>
                      <td>{b.checkOutDate}</td>
                      <td>${b.netAmount?.toFixed(2)}</td>
                      <td><span className={`status-tag ${getStatusClass(b.status)}`}>{b.status}</span></td>
                      <td>
                        {b.status === 'COMPLETED' && (
                          <Link to={`/customer/review/${b.bookingDetails?.[0]?.room?.id}`} className="btn-action btn-review">
                            <FaStar /> Review
                          </Link>
                        )}
                        {b.status === 'PENDING' && (
                          <button className="btn-action btn-cancel"
                            onClick={() => {
                              if (window.confirm('Cancel this booking?')) {
                                api.put(`/bookings/${b.id}/cancel`)
                                  .then(() => setBookings(prev => prev.map(bk => bk.id === b.id ? { ...bk, status: 'CANCELLED' } : bk)));
                              }
                            }}>
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
