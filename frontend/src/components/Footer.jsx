import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter, FaHotel } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top container">
        <div className="footer-column footer-brand">
          <Link to="/" className="footer-logo">
            <FaHotel className="logo-icon" />
            <span>Grand <span className="logo-gold">Deluxe</span></span>
          </Link>
          <p className="brand-description">
            Experience absolute luxury and refinement in our hand-crafted rooms, gourmet restaurants, and award-winning wellness spa.
          </p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/rooms">Our Rooms</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Room Types</h3>
          <ul>
            <li><Link to="/rooms?type=1">Single Rooms</Link></li>
            <li><Link to="/rooms?type=2">Double Rooms</Link></li>
            <li><Link to="/rooms?type=3">Deluxe Suites</Link></li>
            <li><Link to="/rooms?type=4">Executive Suites</Link></li>
            <li><Link to="/rooms?type=6">Luxury Skyline Penthouses</Link></li>
          </ul>
        </div>

        <div className="footer-column footer-contact">
          <h3>Contact Info</h3>
          <p><FaMapMarkerAlt className="contact-icon" /> 123 Luxury Boulevard, Skyline City, USA</p>
          <p><FaPhone className="contact-icon" /> +1 (555) 123-4567</p>
          <p><FaEnvelope className="contact-icon" /> reservations@granddeluxe.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>&copy; {new Date().getFullYear()} Grand Deluxe Hotel. All rights reserved.</p>
          <p className="developer-tag">Designed with Passion</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
