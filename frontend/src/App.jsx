import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './index.css';

// Lazy loaded public pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Rooms = lazy(() => import('./pages/Rooms'));
const RoomDetail = lazy(() => import('./pages/RoomDetail'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

// Lazy loaded dashboard pages
const CustomerDashboard = lazy(() => import('./pages/CustomerDashboard'));
const CustomerReview = lazy(() => import('./pages/CustomerReview'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminRooms = lazy(() => import('./pages/AdminRooms'));
const AdminEmployees = lazy(() => import('./pages/AdminEmployees'));
const ManageBookings = lazy(() => import('./pages/ManageBookings'));
const ManageCustomers = lazy(() => import('./pages/ManageCustomers'));
const ManagePayments = lazy(() => import('./pages/ManagePayments'));
const ManageReviews = lazy(() => import('./pages/ManageReviews'));
const ManageProfile = lazy(() => import('./pages/ManageProfile'));

// Public layout (with Navbar + Footer)
const PublicLayout = () => (
  <>
    <Navbar />
    <main><Outlet /></main>
    <Footer />
  </>
);

// Loading spinner for Suspense
const PageLoader = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
    <div className="spinner"></div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public Routes with Navbar & Footer */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/rooms" element={<Rooms />} />
              <Route path="/rooms/:id" element={<RoomDetail />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* Customer Routes */}
            <Route path="/customer" element={
              <ProtectedRoute roles={['ROLE_CUSTOMER']}>
                <CustomerDashboard />
              </ProtectedRoute>
            } />
            <Route path="/customer/review/:roomId" element={
              <ProtectedRoute roles={['ROLE_CUSTOMER']}>
                <>
                  <Navbar />
                  <CustomerReview />
                  <Footer />
                </>
              </ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/rooms" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
                <AdminRooms />
              </ProtectedRoute>
            } />
            <Route path="/admin/employees" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
                <AdminEmployees />
              </ProtectedRoute>
            } />
            <Route path="/admin/bookings" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
                <ManageBookings />
              </ProtectedRoute>
            } />
            <Route path="/admin/customers" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
                <ManageCustomers />
              </ProtectedRoute>
            } />
            <Route path="/admin/payments" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
                <ManagePayments />
              </ProtectedRoute>
            } />
            <Route path="/admin/reviews" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
                <ManageReviews />
              </ProtectedRoute>
            } />
            <Route path="/admin/profile" element={
              <ProtectedRoute roles={['ROLE_ADMIN']}>
                <ManageProfile />
              </ProtectedRoute>
            } />

            {/* Receptionist Routes */}
            <Route path="/receptionist" element={
              <ProtectedRoute roles={['ROLE_RECEPTIONIST', 'ROLE_ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/receptionist/bookings" element={
              <ProtectedRoute roles={['ROLE_RECEPTIONIST', 'ROLE_ADMIN']}>
                <ManageBookings />
              </ProtectedRoute>
            } />
            <Route path="/receptionist/customers" element={
              <ProtectedRoute roles={['ROLE_RECEPTIONIST', 'ROLE_ADMIN']}>
                <ManageCustomers />
              </ProtectedRoute>
            } />
            <Route path="/receptionist/profile" element={
              <ProtectedRoute roles={['ROLE_RECEPTIONIST', 'ROLE_ADMIN']}>
                <ManageProfile />
              </ProtectedRoute>
            } />

            {/* 404 */}
            <Route path="*" element={
              <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-secondary)' }}>
                <h2 style={{ fontSize: '48px', color: 'var(--accent-gold)' }}>404</h2>
                <p style={{ fontSize: '20px', marginBottom: '20px' }}>Page not found</p>
                <a href="/" className="btn btn-primary">Go Home</a>
              </div>
            } />
          </Routes>
        </Suspense>
      </Router>
    </AuthProvider>
  );
}

export default App;
