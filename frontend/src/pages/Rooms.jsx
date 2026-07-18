import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';
import RoomCard from '../components/RoomCard';
import { FaFilter, FaTimes } from 'react-icons/fa';
import './Rooms.css';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();

  // Filters
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  const [maxPrice, setMaxPrice] = useState('');
  const [status, setStatus] = useState('AVAILABLE');
  const [minRating, setMinRating] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    fetchRoomTypes();
    fetchRooms();
  }, []);

  const fetchRoomTypes = async () => {
    try {
      const res = await api.get('/public/rooms/types');
      setRoomTypes(res.data);
    } catch (err) {
      console.error('Failed to load room types', err);
    }
  };

  const fetchRooms = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/public/rooms');
      setRooms(res.data);
    } catch (err) {
      setError('Failed to load rooms. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSelectedType('');
    setMaxPrice('');
    setStatus('AVAILABLE');
    setMinRating('');
    setSortBy('');
  };

  // Client-side filtering
  let filtered = [...rooms];

  if (selectedType) {
    filtered = filtered.filter(r => r.roomType.id === parseInt(selectedType));
  }
  if (maxPrice) {
    filtered = filtered.filter(r => r.roomType.basePrice * (1 - (r.discountPercent || 0) / 100) <= parseFloat(maxPrice));
  }
  if (status) {
    filtered = filtered.filter(r => r.status === status);
  }
  if (minRating) {
    filtered = filtered.filter(r => r.averageRating >= parseFloat(minRating));
  }

  // Sorting
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => a.roomType.basePrice - b.roomType.basePrice);
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => b.roomType.basePrice - a.roomType.basePrice);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.averageRating - a.averageRating);
  }

  return (
    <div className="rooms-page">
      <div className="rooms-page-hero">
        <div className="rooms-hero-overlay"></div>
        <div className="rooms-hero-content">
          <h1>Our Rooms &amp; Suites</h1>
          <p>Handcrafted for comfort, luxury and an unforgettable stay</p>
        </div>
      </div>

      <div className="container rooms-layout">
        {/* Sidebar Filters */}
        <aside className="rooms-filters">
          <div className="filters-header">
            <h3><FaFilter className="filter-icon" /> Filters</h3>
            <button className="clear-btn" onClick={clearFilters}><FaTimes /> Clear</button>
          </div>

          <div className="filter-group">
            <label>Room Type</label>
            <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
              <option value="">All Types</option>
              {roomTypes.map(rt => (
                <option key={rt.id} value={rt.id}>{rt.name}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All</option>
              <option value="AVAILABLE">Available</option>
              <option value="BOOKED">Booked</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Max Price / Night ($)</label>
            <input 
              type="number" 
              placeholder="e.g. 300" 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(e.target.value)} 
            />
          </div>

          <div className="filter-group">
            <label>Min Rating</label>
            <select value={minRating} onChange={(e) => setMinRating(e.target.value)}>
              <option value="">Any Rating</option>
              <option value="4">4+ Stars</option>
              <option value="4.5">4.5+ Stars</option>
              <option value="5">5 Stars Only</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </aside>

        {/* Main Room Listing */}
        <main className="rooms-listing">
          <div className="rooms-listing-header">
            <p>{filtered.length} {filtered.length === 1 ? 'room' : 'rooms'} found</p>
          </div>

          {loading && (
            <div className="rooms-loading">
              <div className="spinner"></div>
              <p>Loading rooms...</p>
            </div>
          )}

          {error && (
            <div className="rooms-error">
              <p>{error}</p>
              <button className="btn btn-primary" onClick={fetchRooms}>Retry</button>
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="rooms-empty">
              <p>No rooms match your selected filters.</p>
              <button className="btn btn-secondary" onClick={clearFilters}>Clear Filters</button>
            </div>
          )}

          {!loading && !error && (
            <div className="rooms-grid">
              {filtered.map(room => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Rooms;
