import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaWifi, FaWind, FaSwimmingPool, FaCoffee, FaSpa, FaDumbbell, FaCar, FaUtensils } from 'react-icons/fa';
import './RoomCard.css';

// Helper to resolve react-icons components from standard DB names
const renderAmenityIcon = (iconName) => {
  switch (iconName) {
    case 'FaWifi': return <FaWifi title="Free High-speed WiFi" />;
    case 'FaWind': return <FaWind title="Air Conditioning" />;
    case 'FaSwimmingPool': return <FaSwimmingPool title="Swimming Pool" />;
    case 'FaCar': return <FaCar title="Valet Parking" />;
    case 'FaCoffee': return <FaCoffee title="Complimentary Breakfast" />;
    case 'FaDumbbell': return <FaDumbbell title="24/7 Gym" />;
    case 'FaSpa': return <FaSpa title="Luxury Spa" />;
    case 'FaUtensils': return <FaUtensils title="In-house Restaurant" />;
    default: return null;
  }
};

const RoomCard = ({ room }) => {
  const { id, roomNumber, roomType, status, description, discountPercent, averageRating, amenities } = room;
  const originalPrice = roomType.basePrice;
  const finalPrice = discountPercent > 0 ? originalPrice * (1 - discountPercent / 100) : originalPrice;

  // Use a fallback stock image based on room type id if gallery is empty
  const getRoomFallbackImage = (typeId) => {
    switch (typeId) {
      case 1: return 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80';
      case 2: return 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80';
      case 3: return 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80';
      case 4: return 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80';
      case 5: return 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=600&q=80';
      default: return 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80';
    }
  };

  return (
    <div className="room-card">
      <div className="room-card-image">
        <img src={getRoomFallbackImage(roomType.id)} alt={roomType.name} />
        {discountPercent > 0 && (
          <span className="room-discount-badge">-{discountPercent}% OFF</span>
        )}
        <div className="room-price-tag">
          {discountPercent > 0 ? (
            <>
              <span className="original-price">${originalPrice.toFixed(0)}</span>
              <span className="final-price">${finalPrice.toFixed(0)}</span>
            </>
          ) : (
            <span className="final-price">${originalPrice.toFixed(0)}</span>
          )}
          <span className="price-unit">/ night</span>
        </div>
      </div>

      <div className="room-card-content">
        <div className="room-card-header">
          <h3>{roomType.name} - Room {roomNumber}</h3>
          {averageRating > 0 && (
            <div className="room-rating">
              <FaStar className="star-icon" />
              <span>{averageRating.toFixed(1)}</span>
            </div>
          )}
        </div>

        <p className="room-description">{description || roomType.description}</p>
        
        <div className="room-specs">
          <span>Capacity: {roomType.capacity} Guests</span>
          {roomType.maxChildren > 0 && <span>, {roomType.maxChildren} Children</span>}
        </div>

        <div className="room-amenities-icons">
          {amenities && amenities.slice(0, 5).map((amenity) => (
            <span key={amenity.id} className="amenity-icon-wrapper">
              {renderAmenityIcon(amenity.iconName)}
            </span>
          ))}
          {amenities && amenities.length > 5 && (
            <span className="amenity-more">+{amenities.length - 5} more</span>
          )}
        </div>

        <div className="room-card-footer">
          <span className={`room-status-indicator status-${status.toLowerCase()}`}>
            {status}
          </span>
          <Link to={`/rooms/${id}`} className="btn btn-primary btn-book-view">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
export { renderAmenityIcon };
