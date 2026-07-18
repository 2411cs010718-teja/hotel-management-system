import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaMoon, FaSun, FaUser, FaSignOutAlt, FaBars, FaTimes, FaHotel } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, theme, toggleTheme, isAdmin, isReceptionist } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardPath = () => {
    if (isAdmin()) return '/admin';
    if (isReceptionist()) return '/receptionist';
    return '/customer';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo">
          <FaHotel className="logo-icon" />
          <span>Grand <span className="logo-gold">Deluxe</span></span>
        </Link>

        <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link to="/" className="nav-links" onClick={() => setIsOpen(false)}>Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-links" onClick={() => setIsOpen(false)}>About</Link>
          </li>
          <li className="nav-item">
            <Link to="/rooms" className="nav-links" onClick={() => setIsOpen(false)}>Rooms</Link>
          </li>
          <li className="nav-item">
            <Link to="/gallery" className="nav-links" onClick={() => setIsOpen(false)}>Gallery</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-links" onClick={() => setIsOpen(false)}>Contact</Link>
          </li>

          {user ? (
            <>
              <li className="nav-item">
                <Link to={getDashboardPath()} className="nav-links nav-dashboard-btn" onClick={() => setIsOpen(false)}>
                  <FaUser className="nav-icon" /> Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="nav-links nav-logout-btn">
                  <FaSignOutAlt className="nav-icon" /> Logout
                </button>
              </li>
            </>
          ) : (
            <li className="nav-item">
              <Link to="/login" className="nav-links nav-login-btn" onClick={() => setIsOpen(false)}>Login</Link>
            </li>
          )}

          <li className="nav-item theme-toggle-item">
            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <FaSun className="sun-icon" /> : <FaMoon className="moon-icon" />}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
