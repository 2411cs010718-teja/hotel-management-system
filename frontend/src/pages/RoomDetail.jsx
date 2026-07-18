import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FaStar, FaWifi, FaWind, FaSwimmingPool, FaCoffee, FaSpa, FaDumbbell, FaCar, FaUtensils, FaUser, FaChild } from 'react-icons/fa';
import './RoomDetail.css';

const iconMap = {
  FaWifi: <FaWifi />, FaWind: <FaWind />, FaSwimmingPool: <FaSwimmingPool />,
  FaCar: <FaCar />, FaCoffee: <FaCoffee />, FaDumbbell: <FaDumbbell />,
  FaSpa: <FaSpa />, FaUtensils: <FaUtensils />
};

const ROOM_IMAGES = {
  1: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80',
  2: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80',
  3: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
  4: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
  5: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
};

const RoomDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isCustomer } = useAuth();

  const [room, setRoom] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({ checkIn: '', checkOut: '', guests: 1, children: 0, paymentMethod: 'CARD' });
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const [roomRes, reviewRes] = await Promise.all([
          api.get(`/public/rooms/${id}`),
          api.get(`/public/reviews/room/${id}`).catch(() => ({ data: [] }))
        ]);
        setRoom(roomRes.data);
        setReviews(reviewRes.data);
      } catch (err) {
        navigate('/rooms');
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  const calcNights = () => {
    if (!booking.checkIn || !booking.checkOut) return 0;
    const diff = new Date(booking.checkOut) - new Date(booking.checkIn);
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const nights = calcNights();
  const basePrice = room ? room.roomType.basePrice : 0;
  const discountPercent = room ? (room.discountPercent || 0) : 0;
  const pricePerNight = basePrice * (1 - discountPercent / 100);
  const taxRate = 0.12;
  const baseAmount = pricePerNight * nights;
  const taxAmount = baseAmount * taxRate;
  const totalAmount = baseAmount + taxAmount;

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    if (!isCustomer()) { setBookingError('Only customers can book rooms.'); return; }

    setBookingLoading(true);
    setBookingError('');
    setBookingSuccess('');

    try {
      await api.post('/bookings', {
        roomId: parseInt(id),
        checkInDate: booking.checkIn,
        checkOutDate: booking.checkOut,
        guestsCount: booking.guests,
        childrenCount: booking.children,
        paymentMethod: booking.paymentMethod
      });
      setBookingSuccess('🎉 Booking successful! Check your dashboard for details.');
      setTimeout(() => navigate('/customer'), 3000);
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="detail-loading">
      <div className="spinner"></div>
      <p>Loading room details...</p>
    </div>
  );

  if (!room) return null;

  const imgSrc = ROOM_IMAGES[room.roomType.id] || ROOM_IMAGES[1];

  return (
    <div className="room-detail-page">
      <div className="room-detail-hero" style={{ backgroundImage: `url(${imgSrc})` }}>
        <div className="room-detail-hero-overlay"></div>
        <div className="container room-detail-hero-content">
          <h1>{room.roomType.name} - Room {room.roomNumber}</h1>
          {room.averageRating > 0 && (
            <div className="detail-rating">
              <FaStar /> <span>{room.averageRating.toFixed(1)}</span>
              <span className="rating-count">({reviews.length} reviews)</span>
            </div>
          )}
          <span className={`status-badge status-${room.status.toLowerCase()}`}>{room.status}</span>
        </div>
      </div>

      <div className="container room-detail-layout">
        {/* Left: Room Info */}
        <div className="room-detail-info">
          <section className="detail-section">
            <h2>Room Overview</h2>
            <p>{room.description || room.roomType.description}</p>
          </section>

          <section className="detail-section">
            <h2>Room Specifications</h2>
            <div className="specs-grid">
              <div className="spec-item">
                <FaUser className="spec-icon" />
                <div>
                  <strong>Max Guests</strong>
                  <p>{room.roomType.capacity} Adults</p>
                </div>
              </div>
              {room.roomType.maxChildren > 0 && (
                <div className="spec-item">
                  <FaChild className="spec-icon" />
                  <div>
                    <strong>Children</strong>
                    <p>Up to {room.roomType.maxChildren}</p>
                  </div>
                </div>
              )}
              <div className="spec-item">
                <FaStar className="spec-icon" />
                <div>
                  <strong>Floor</strong>
                  <p>Floor {room.floor || 1}</p>
                </div>
              </div>
            </div>
          </section>

          {room.amenities && room.amenities.length > 0 && (
            <section className="detail-section">
              <h2>Amenities</h2>
              <div className="amenities-list">
                {room.amenities.map(a => (
                  <div key={a.id} className="amenity-item">
                    <span className="amenity-list-icon">{iconMap[a.iconName] || '✓'}</span>
                    <span>{a.name}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {reviews.length > 0 && (
            <section className="detail-section reviews-section">
              <h2>Guest Reviews</h2>
              <div className="reviews-list">
                {reviews.map(r => (
                  <div key={r.id} className="review-item">
                    <div className="review-header">
                      <strong>{r.customer?.firstName} {r.customer?.lastName}</strong>
                      <div className="review-stars">
                        {[...Array(r.rating)].map((_, i) => <FaStar key={i} className="star-filled" />)}
                      </div>
                    </div>
                    <p className="review-comment">{r.comment}</p>
                    <span className="review-date">{new Date(r.reviewDate).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right: Booking Form */}
        <div className="room-detail-booking">
          <div className="booking-card">
            <div className="booking-card-header">
              <div className="booking-price-display">
                {discountPercent > 0 && (
                  <span className="original-price-sm">${basePrice.toFixed(0)}</span>
                )}
                <span className="current-price">${pricePerNight.toFixed(0)}</span>
                <span className="per-night-text">/ night</span>
              </div>
              {discountPercent > 0 && (
                <span className="discount-pill">-{discountPercent}% OFF</span>
              )}
            </div>

            <form onSubmit={handleBooking} className="booking-form">
              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label">Check In</label>
                  <input type="date" className="form-control"
                    min={new Date().toISOString().split('T')[0]}
                    value={booking.checkIn}
                    onChange={(e) => setBooking({ ...booking, checkIn: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Check Out</label>
                  <input type="date" className="form-control"
                    min={booking.checkIn || new Date().toISOString().split('T')[0]}
                    value={booking.checkOut}
                    onChange={(e) => setBooking({ ...booking, checkOut: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-group">
                  <label className="form-label">Guests</label>
                  <select className="form-control" value={booking.guests}
                    onChange={(e) => setBooking({ ...booking, guests: parseInt(e.target.value) })}>
                    {[...Array(room.roomType.capacity)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1} Adult{i > 0 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Children</label>
                  <select className="form-control" value={booking.children}
                    onChange={(e) => setBooking({ ...booking, children: parseInt(e.target.value) })}>
                    {[...Array(room.roomType.maxChildren + 1)].map((_, i) => (
                      <option key={i} value={i}>{i} {i === 1 ? 'Child' : 'Children'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Payment Method</label>
                <select className="form-control" value={booking.paymentMethod}
                  onChange={(e) => setBooking({ ...booking, paymentMethod: e.target.value })}>
                  <option value="CARD">Credit / Debit Card</option>
                  <option value="CASH">Cash at Check-In</option>
                  <option value="UPI">UPI</option>
                </select>
              </div>

              {nights > 0 && (
                <div className="price-breakdown">
                  <div className="breakdown-row">
                    <span>${pricePerNight.toFixed(0)} × {nights} night{nights > 1 ? 's' : ''}</span>
                    <span>${baseAmount.toFixed(2)}</span>
                  </div>
                  <div className="breakdown-row">
                    <span>Taxes &amp; fees (12%)</span>
                    <span>${taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="breakdown-total">
                    <span>Total</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              )}

              {bookingError && <div className="alert alert-danger">{bookingError}</div>}
              {bookingSuccess && <div className="alert alert-success">{bookingSuccess}</div>}

              {user ? (
                <button type="submit" className="btn btn-primary btn-book-now" disabled={bookingLoading}>
                  {bookingLoading ? 'Processing...' : 'Book Now'}
                </button>
              ) : (
                <button type="button" className="btn btn-primary btn-book-now"
                  onClick={() => navigate('/login')}>
                  Login to Book
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;
