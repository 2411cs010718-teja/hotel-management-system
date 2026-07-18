import React, { useState } from 'react';
import { FaEye, FaTimes } from 'react-icons/fa';
import './Gallery.css';

const GALLERY_ITEMS = [
  { id: 1, category: 'Rooms', url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80', title: 'Luxury Single Suite' },
  { id: 2, category: 'Rooms', url: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80', title: 'Garden Court Double' },
  { id: 3, category: 'Dining', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80', title: 'The Royal Banquet Restaurant' },
  { id: 4, category: 'Dining', url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80', title: 'Michelin Star Chef Specials' },
  { id: 5, category: 'Wellness', url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80', title: 'Infinity Heated Spa Pool' },
  { id: 6, category: 'Wellness', url: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=600&q=80', title: 'Rejuvenating Aromatherapy Spa' },
  { id: 7, category: 'Exterior', url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80', title: 'Main Grand Entrance Facade' },
  { id: 8, category: 'Exterior', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80', title: 'Bespoke Skylight Garden Courtyard' }
];

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [lightboxImg, setLightboxImg] = useState(null);

  const filteredItems = filter === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <div className="gallery-page container section-padding">
      <div className="section-title">
        <h2>Visual Journey</h2>
        <div className="gold-divider"></div>
        <p>A glimpse into the stunning spaces, dining experiences, and details at Grand Deluxe</p>
      </div>

      {/* Categories Filter */}
      <div className="gallery-filters">
        {['All', 'Rooms', 'Dining', 'Wellness', 'Exterior'].map((cat) => (
          <button 
            key={cat} 
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="gallery-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="gallery-card" onClick={() => setLightboxImg(item.url)}>
            <img src={item.url} alt={item.title} />
            <div className="gallery-overlay">
              <FaEye className="overlay-view-icon" />
              <h3>{item.title}</h3>
              <span>{item.category}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div className="lightbox-modal" onClick={() => setLightboxImg(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImg(null)}>
            <FaTimes />
          </button>
          <img src={lightboxImg} alt="Lightbox View" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
};

export default Gallery;
