import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FaCheck, FaTimes, FaSignInAlt, FaSignOutAlt, FaCalendarAlt } from 'react-icons/fa';
import './Dashboard.css';

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings');
      setBookings(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/bookings/${id}/status?status=${status}`);
      setSuccess(`Booking status updated to ${status}`);
      fetchBookings();
    } catch (err) {
      setError('Failed to update booking status');
    }
  };

  const handleCheckIn = async (id) => {
    try {
      await api.put(`/bookings/${id}/check-in`);
      setSuccess('Customer checked in successfully');
      fetchBookings();
    } catch (err) {
      setError('Check-in failed');
    }
  };

  const handleCheckOut = async (id) => {
    try {
      await api.put(`/bookings/${id}/check-out`);
      setSuccess('Customer checked out successfully');
      fetchBookings();
    } catch (err) {
      setError('Check-out failed');
    }
  };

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
            <h1>Manage Bookings</h1>
            <p>Approve, cancel, check-in, and check-out guest bookings</p>
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {loading ? (
          <div className="dash-loading"><div className="spinner"></div></div>
        ) : (
          <div className="data-table-section">
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Room #</th>
                    <th>Dates</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td><strong>#{b.id}</strong></td>
                      <td>
                        {b.customer?.firstName} {b.customer?.lastName}
                        <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>{b.customer?.user?.email}</div>
                      </td>
                      <td>{b.bookingDetails?.[0]?.room?.roomNumber || 'N/A'}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                          <FaCalendarAlt style={{ color: 'var(--accent-gold)' }} />
                          <span>{b.checkInDate} to {b.checkOutDate}</span>
                        </div>
                      </td>
                      <td>${b.netAmount?.toFixed(2)}</td>
                      <td>
                        <span className={`status-tag ${getStatusClass(b.status)}`}>{b.status}</span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {b.status === 'PENDING' && (
                            <>
                              <button className="btn-action btn-review" onClick={() => handleStatusChange(b.id, 'CONFIRMED')}><FaCheck /> Approve</button>
                              <button className="btn-action btn-cancel" onClick={() => handleStatusChange(b.id, 'CANCELLED')}><FaTimes /> Reject</button>
                            </>
                          )}
                          {b.status === 'CONFIRMED' && (
                            <>
                              <button className="btn-action btn-review" onClick={() => handleCheckIn(b.id)}><FaSignInAlt /> Check In</button>
                              <button className="btn-action btn-cancel" onClick={() => handleStatusChange(b.id, 'CANCELLED')}><FaTimes /> Cancel</button>
                            </>
                          )}
                          {b.status === 'COMPLETED' && (
                            <span style={{ fontSize: '12px', color: 'var(--text-light)', fontWeight: 500 }}>Checked Out</span>
                          )}
                          {b.status === 'CANCELLED' && (
                            <span style={{ fontSize: '12px', color: 'var(--danger)', fontWeight: 500 }}>Cancelled</span>
                          )}
                          {/* If guest is currently checked in (e.g. status is something like checked_in or confirmed with check-in timestamp) */}
                          {/* Wait! In our database/data.sql we have COMPLETED, PENDING, CONFIRMED, CANCELLED. */}
                          {/* Usually checkout transitions from CONFIRMED after they check in. Let's see if we show checkout option */}
                          {b.status === 'CONFIRMED' && b.bookingDetails?.[0]?.room?.status === 'BOOKED' && (
                            <button className="btn-action btn-review" onClick={() => handleCheckOut(b.id)} style={{ backgroundColor: '#0288d1', color: 'white' }}><FaSignOutAlt /> Check Out</button>
                          )}
                        </div>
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

export default ManageBookings;
