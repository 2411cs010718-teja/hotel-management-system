import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaTachometerAlt, FaBed, FaCalendarCheck, FaUserTie, 
  FaUsers, FaCreditCard, FaStar, FaSignOutAlt, FaHome, FaUser 
} from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
  const { logout, isAdmin, isReceptionist } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <h3>Grand <span className="text-gold">Deluxe</span></h3>
        <p className="sidebar-role">{isAdmin() ? 'Administrator' : 'Receptionist'}</p>
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink to={isAdmin() ? '/admin' : '/receptionist'} end className={({ isActive }) => isActive ? 'active' : ''}>
            <FaTachometerAlt className="sidebar-icon" />
            <span>Dashboard</span>
          </NavLink>
        </li>

        {isAdmin() && (
          <>
            <li>
              <NavLink to="/admin/rooms" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaBed className="sidebar-icon" />
                <span>Manage Rooms</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/employees" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaUserTie className="sidebar-icon" />
                <span>Manage Staff</span>
              </NavLink>
            </li>
          </>
        )}

        <li>
          <NavLink to={isAdmin() ? '/admin/bookings' : '/receptionist/bookings'} className={({ isActive }) => isActive ? 'active' : ''}>
            <FaCalendarCheck className="sidebar-icon" />
            <span>Bookings</span>
          </NavLink>
        </li>

        <li>
          <NavLink to={isAdmin() ? '/admin/customers' : '/receptionist/customers'} className={({ isActive }) => isActive ? 'active' : ''}>
            <FaUsers className="sidebar-icon" />
            <span>Customers</span>
          </NavLink>
        </li>

        {isAdmin() && (
          <>
            <li>
              <NavLink to="/admin/payments" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaCreditCard className="sidebar-icon" />
                <span>Payments</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/reviews" className={({ isActive }) => isActive ? 'active' : ''}>
                <FaStar className="sidebar-icon" />
                <span>Reviews</span>
              </NavLink>
            </li>
          </>
        )}

        <li>
          <NavLink to={isAdmin() ? '/admin/profile' : '/receptionist/profile'} className={({ isActive }) => isActive ? 'active' : ''}>
            <FaUser className="sidebar-icon" />
            <span>My Profile</span>
          </NavLink>
        </li>

        <li className="sidebar-divider"></li>

        <li>
          <NavLink to="/" className="nav-home-link">
            <FaHome className="sidebar-icon" />
            <span>Back to Site</span>
          </NavLink>
        </li>

        <li>
          <button onClick={handleLogout} className="btn-sidebar-logout">
            <FaSignOutAlt className="sidebar-icon" />
            <span>Logout</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
