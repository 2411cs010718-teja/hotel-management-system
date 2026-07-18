import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FaStar, FaUser, FaBed, FaCalendarAlt } from 'react-icons/fa';
import './Dashboard.css';

const ManageReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/admin/reviews')
      .then(res => setReviews(res.data))
      .catch(err => {
        console.error(err);
        setError('Failed to fetch reviews');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-dashboard-layout">
      <Sidebar />
      <main className="admin-dashboard-main">
        <div className="admin-page-header">
          <div>
            <h1>Guest Reviews</h1>
            <p>Review customer feedback, comments, and ratings left by guests</p>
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
                    <th>Review ID</th>
                    <th>Customer</th>
                    <th>Room ID</th>
                    <th>Rating</th>
                    <th>Comment</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map(r => (
                    <tr key={r.id}>
                      <td><strong>#{r.id}</strong></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <FaUser style={{ color: 'var(--accent-gold)' }} />
                          <span>{r.customer?.firstName} {r.customer?.lastName}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <FaBed style={{ color: 'var(--info)' }} />
                          <span>Room #{r.roomId}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '2px' }}>
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} style={{ color: i < r.rating ? 'var(--accent-gold)' : 'var(--border-color)' }} />
                          ))}
                        </div>
                      </td>
                      <td><p style={{ maxWidth: '300px', margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>{r.comment}</p></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
                          <FaCalendarAlt style={{ color: 'var(--text-light)' }} />
                          <span>{new Date(r.reviewDate).toLocaleDateString()}</span>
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

export default ManageReviews;
