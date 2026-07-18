import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUserFriends, FaSearch, FaStar, FaAward, FaGlassCheers, FaSpa } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('1');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut) return;
    navigate(`/rooms?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content container">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            A Sanctuary of Sovereign Luxury
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Indulge in an exquisite blend of high-end design, gourmet dining, and unparalleled personal hospitality.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-buttons"
          >
            <button onClick={() => navigate('/rooms')} className="btn btn-primary">Discover Rooms</button>
            <button onClick={() => navigate('/about')} className="btn btn-secondary text-white-border">Explore Hotel</button>
          </motion.div>
        </div>
      </header>

      {/* Booking Search Quick Bar */}
      <section className="booking-bar-section container">
        <form onSubmit={handleSearch} className="booking-search-form">
          <div className="search-field">
            <FaCalendarAlt className="search-field-icon" />
            <div className="field-inputs">
              <label>Check In</label>
              <input 
                type="date" 
                required 
                min={new Date().toISOString().split('T')[0]}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
          </div>

          <div className="search-field">
            <FaCalendarAlt className="search-field-icon" />
            <div className="field-inputs">
              <label>Check Out</label>
              <input 
                type="date" 
                required 
                min={checkIn || new Date().toISOString().split('T')[0]}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          <div className="search-field">
            <FaUserFriends className="search-field-icon" />
            <div className="field-inputs">
              <label>Guests</label>
              <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-search">
            <FaSearch className="search-btn-icon" /> Search Availability
          </button>
        </form>
      </section>

      {/* Features Grid */}
      <section className="features-section container section-padding">
        <div className="section-title">
          <h2>An Exquisite Experience</h2>
          <div className="gold-divider"></div>
          <p>Unsurpassed features curated for our royal guests</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <FaAward className="feature-icon" />
            <h3>5-Star Excellence</h3>
            <p>Voted the finest hospitality destination globally for five consecutive years.</p>
          </div>
          <div className="feature-card">
            <FaGlassCheers className="feature-icon" />
            <h3>Gourmet Dining</h3>
            <p>Three Michelin-starred culinary venues offering classic and modern masterpieces.</p>
          </div>
          <div className="feature-card">
            <FaSpa className="feature-icon" />
            <h3>Wellness & Spa</h3>
            <p>Indulge in private therapies, thermal pools, and rejuvenating mineral wraps.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="testimonials-overlay"></div>
        <div className="container testimonials-content">
          <div className="testimonial-stars">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>
          <blockquote>
            "The level of service, attention to detail, and sheer comfort in the royal penthouse suite exceeded all of our expectations. A truly unforgettable weekend sanctuary."
          </blockquote>
          <cite>Lord Sebastian Vane</cite>
        </div>
      </section>
    </div>
  );
};

export default Home;
