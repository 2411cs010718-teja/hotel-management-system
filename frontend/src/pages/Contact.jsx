import React, { useState } from 'react';
import api from '../services/api';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await api.post('/public/contact', form);
      setSuccess('✅ Your message has been sent. Our team will contact you within 24 hours.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="container contact-hero-content">
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you. Contact our dedicated concierge team.</p>
        </div>
      </div>

      <div className="container contact-layout section-padding">
        <div className="contact-info">
          <h2>Contact Information</h2>
          <div className="gold-divider-left"></div>
          <p className="contact-intro">
            Whether you have a question about a booking, need help planning your visit, or simply wish to share feedback — our team is here to assist you 24/7.
          </p>

          <div className="contact-details">
            <div className="contact-detail-item">
              <div className="contact-icon-box"><FaMapMarkerAlt /></div>
              <div>
                <strong>Hotel Address</strong>
                <p>123 Luxury Boulevard, Skyline City, USA 10001</p>
              </div>
            </div>
            <div className="contact-detail-item">
              <div className="contact-icon-box"><FaPhone /></div>
              <div>
                <strong>Reservations & Inquiries</strong>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="contact-detail-item">
              <div className="contact-icon-box"><FaEnvelope /></div>
              <div>
                <strong>Email Us</strong>
                <p>reservations@granddeluxe.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <h2>Send a Message</h2>
          <div className="gold-divider-left" style={{ marginBottom: '24px' }}></div>

          {success && <div className="alert alert-success">{success}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-row-two">
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input className="form-control" type="text" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input className="form-control" type="email" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <input className="form-control" type="text" value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            </div>

            <div className="form-group">
              <label className="form-label">Your Message *</label>
              <textarea className="form-control" rows={6} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })} required />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              <FaPaperPlane style={{ marginRight: '8px' }} />
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
