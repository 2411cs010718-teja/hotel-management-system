import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { FaStar, FaChevronLeft } from 'react-icons/fa';
import './RoomDetail.css';

const CustomerReview = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await api.post('/reviews', {
        roomId: parseInt(roomId),
        rating: rating,
        comment: comment
      });
      setSuccess('🎉 Review submitted successfully! Thank you for your feedback.');
      setTimeout(() => navigate('/customer'), 2500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-primary)', minHeight: 'calc(100vh - 80px)', padding: '50px 24px' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        <Link to="/customer" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-gold)', textDecoration: 'none', marginBottom: '24px', fontWeight: 600, fontSize: '14px' }}>
          <FaChevronLeft /> Back to Dashboard
        </Link>

        <div className="booking-card" style={{ padding: '30px' }}>
          <h2>Submit Guest Review</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px', marginBottom: '24px' }}>
            We hope you enjoyed your stay! Share your experience with our community.
          </p>

          {success && <div className="alert alert-success">{success}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label className="form-label" style={{ display: 'block', marginBottom: '8px' }}>Your Rating</label>
              <div style={{ display: 'flex', gap: '8px', fontSize: '28px' }}>
                {[...Array(5)].map((_, i) => {
                  const val = i + 1;
                  return (
                    <FaStar
                      key={i}
                      style={{
                        cursor: 'pointer',
                        color: val <= (hoverRating || rating) ? 'var(--accent-gold)' : 'var(--border-color)',
                        transition: 'color 0.15s ease'
                      }}
                      onClick={() => setRating(val)}
                      onMouseEnter={() => setHoverRating(val)}
                      onMouseLeave={() => setHoverRating(0)}
                    />
                  );
                })}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Review Comment *</label>
              <textarea
                className="form-control"
                rows={6}
                placeholder="Write your review here... How was the room comfort? The staff service?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px', padding: '14px' }} disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CustomerReview;
