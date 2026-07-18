import React from 'react';
import { FaHistory, FaUtensils, FaSpa, FaConciergeBell } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="container about-hero-content">
          <h1>Our Legacy of Elegance</h1>
          <p>Crafting moments of luxury, comfort, and distinction since 1928.</p>
        </div>
      </div>

      <section className="about-intro container section-padding">
        <div className="about-grid">
          <div className="about-text">
            <h2>The Art of Hospitality</h2>
            <div className="gold-divider-left"></div>
            <p>
              Nestled in the heart of Skyline City, Grand Deluxe represents a landmark of architectural grandeur and refined indulgence. Over nearly a century, we have welcomed royalty, heads of state, and discerning travelers from around the globe.
            </p>
            <p>
              Every corner of the hotel has been carefully detailed to combine classical European majesty with cutting-edge smart home comforts. Our staff stands ready with intuitive, highly personalized service to fulfill your every request.
            </p>
          </div>
          <div className="about-image-wrapper">
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" alt="Hotel Interior Lobby" />
          </div>
        </div>
      </section>

      <section className="services-showcase section-padding">
        <div className="container">
          <div className="section-title">
            <h2>World-Class Experiences</h2>
            <div className="gold-divider"></div>
            <p>Every facility at Grand Deluxe is designed to provide ultimate sensory delight</p>
          </div>

          <div className="services-grid">
            <div className="service-card-premium">
              <FaHistory className="service-icon" />
              <h3>Rich Heritage</h3>
              <p>A beautifully restored historic structure with preserved frescoes, vintage moldings, and rich stories.</p>
            </div>
            <div className="service-card-premium">
              <FaUtensils className="service-icon" />
              <h3>Fine Gastronomy</h3>
              <p>Gourmet meals crafted by legendary chefs, paired with vintage wines selected by our master sommeliers.</p>
            </div>
            <div className="service-card-premium">
              <FaSpa className="service-icon" />
              <h3>Rejuvenating Spa</h3>
              <p>Tranquil massage rooms, organic herbal oil wraps, steam chambers, and private relaxation lounges.</p>
            </div>
            <div className="service-card-premium">
              <FaConciergeBell className="service-icon" />
              <h3>Elite Butler Service</h3>
              <p>Dedicated personal butler services available around the clock for our executive suite guests.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
