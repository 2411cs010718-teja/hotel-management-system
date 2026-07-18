-- Hotel Management System Seed Data

USE hotel_management_db;

-- Insert Roles
INSERT INTO roles (id, name) VALUES 
(1, 'ROLE_ADMIN'),
(2, 'ROLE_RECEPTIONIST'),
(3, 'ROLE_CUSTOMER');

-- Insert Users (Password: 'admin123' for admin, 'receptionist123' for receptionist, 'customer123' for customers)
INSERT INTO users (id, username, password, email, phone, role_id, enabled) VALUES 
(1, 'admin', '$2a$10$SnRDvuwm70zjZR3OISTvUuAB2FwblVQqNEvrLz16ZWeG5suKDr34q', 'admin@granddeluxe.com', '9876543210', 1, 1),
(2, 'receptionist', '$2a$10$LlGWGcBEd5aX9bp95P0Kw.KaribT4zwc9U3Sd/tOIVuDSUFU0kCWO', 'reception@granddeluxe.com', '9876543211', 2, 1),
(3, 'john.doe', '$2a$10$.C.b2PAQdb6nLR8ts.TIfu83HifNOohW3pMDlOOi2ihx3ba2bwp7a', 'john.doe@gmail.com', '9876543212', 3, 1),
(4, 'jane.smith', '$2a$10$.C.b2PAQdb6nLR8ts.TIfu83HifNOohW3pMDlOOi2ihx3ba2bwp7a', 'jane.smith@gmail.com', '9876543213', 3, 1);

-- Insert Customer Profiles
INSERT INTO customers (id, user_id, first_name, last_name, document_type, document_number, address, gender) VALUES 
(1, 3, 'John', 'Doe', 'PASSPORT', 'US1234567', '123 Wall Street, New York, USA', 'MALE'),
(2, 4, 'Jane', 'Smith', 'DRIVING_LICENSE', 'DL9876543', '456 Oak Avenue, California, USA', 'FEMALE');

-- Insert Employee Profiles
INSERT INTO employees (id, user_id, first_name, last_name, job_title, salary, hire_date, department) VALUES 
(1, 1, 'Ganesh', 'Perugu', 'Hotel Administrator', 95000.0, '2025-01-10', 'Management'),
(2, 2, 'Sarah', 'Connor', 'Front Desk Executive', 45000.0, '2025-02-15', 'Front Office');

-- Insert Room Types
INSERT INTO room_types (id, name, base_price, capacity, max_children, description) VALUES 
(1, 'Single Room', 120.0, 1, 0, 'Cosy room perfect for solo business travelers. Features a comfortable single bed, workspace, and premium bath products.'),
(2, 'Double Room', 180.0, 2, 1, 'Elegant room designed for couples. Equipped with a queen-size bed, private balcony, and state-of-the-art amenities.'),
(3, 'Deluxe Room', 250.0, 2, 2, 'Spacious room offering beautiful city views, king-size bed, seating lounge, and high-end room service options.'),
(4, 'Suite', 400.0, 4, 2, 'Luxury multi-room suite with separated living room, mini bar, dining area, and marble bathroom with jacuzzi.'),
(5, 'Family Room', 320.0, 4, 3, 'Designed for comfort and convenience. Contains two queen beds, children activity desk, and ample space for the entire family.'),
(6, 'Luxury Suite', 650.0, 4, 2, 'The pinnacle of luxury. Features panoramic ocean views, private terrace, premium butler service, and complimentary spa entry.');

-- Insert Amenities
INSERT INTO amenities (id, name, icon_name) VALUES 
(1, 'Free High-speed WiFi', 'FaWifi'),
(2, 'Air Conditioning', 'FaWind'),
(3, 'Swimming Pool Access', 'FaSwimmingPool'),
(4, 'Valet Parking', 'FaCar'),
(5, 'Complimentary Breakfast', 'FaCoffee'),
(6, '24/7 Gym Membership', 'FaDumbbell'),
(7, 'Luxury Spa Entrance', 'FaSpa'),
(8, 'In-House Restaurant', 'FaUtensils');

-- Insert Rooms
INSERT INTO rooms (id, room_number, room_type_id, status, description, discount_percent, average_rating, floor) VALUES 
(1, '101', 1, 'AVAILABLE', 'Charming single room on the first floor near the lobby.', 0.0, 4.2, 1),
(2, '102', 1, 'AVAILABLE', 'Quiet single room facing the inner garden courtyard.', 10.0, 4.5, 1),
(3, '103', 2, 'AVAILABLE', 'Spacious double bed room with custom interior styling.', 0.0, 4.0, 1),
(4, '201', 2, 'AVAILABLE', 'Second floor double room with an attached sunlit balcony.', 5.0, 4.6, 2),
(5, '202', 3, 'AVAILABLE', 'Deluxe room with panoramic park views and luxury bedding.', 15.0, 4.8, 2),
(6, '203', 3, 'AVAILABLE', 'Corner deluxe room with extra lounge area and custom furnishings.', 0.0, 4.3, 2),
(7, '301', 4, 'AVAILABLE', 'Beautiful executive suite on the third floor with direct access to pool.', 0.0, 4.9, 3),
(8, '302', 5, 'AVAILABLE', 'Spacious family layout with modern soundproofing and play zone.', 10.0, 4.7, 3),
(9, '401', 6, 'AVAILABLE', 'Top floor royal penthouse suite with private jacuzzi and skyline views.', 20.0, 5.0, 4);

-- Map Room Amenities (Many-to-Many)
INSERT INTO room_amenities (room_id, amenity_id) VALUES 
(1, 1), (1, 2), (1, 4),
(2, 1), (2, 2), (2, 5),
(3, 1), (3, 2), (3, 4), (3, 5),
(4, 1), (4, 2), (4, 4), (4, 5),
(5, 1), (5, 2), (5, 3), (5, 4), (5, 5), (5, 6),
(6, 1), (6, 2), (6, 3), (6, 4), (6, 5), (6, 6),
(7, 1), (7, 2), (7, 3), (7, 4), (7, 5), (7, 6), (7, 7), (7, 8),
(8, 1), (8, 2), (8, 4), (8, 5), (8, 6),
(9, 1), (9, 2), (9, 3), (9, 4), (9, 5), (9, 6), (9, 7), (9, 8);

-- Insert Gallery Images (Mock urls using Unsplash)
INSERT INTO gallery (id, room_id, image_url, description) VALUES 
(1, 1, 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80', 'Charming Single Bed Setup'),
(2, 2, 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80', 'Garden View Single Room'),
(3, 3, 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80', 'Double Bed Comfort Setup'),
(4, 5, 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=600&q=80', 'Premium Deluxe Suite Lounge'),
(5, 7, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80', 'Executive Suite Jacuzzi and Living Area'),
(6, 9, 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80', 'Luxury Suite Ocean View Terrace');

-- Insert Contact Messages
INSERT INTO contact_messages (id, name, email, subject, message, status) VALUES 
(1, 'Alice Green', 'alice@example.com', 'Corporate Event Booking Query', 'Hello, we would like to book 5 rooms for a corporate gathering from August 10th to 15th. Do you offer corporate group discounts?', 'UNREAD'),
(2, 'Robert Downey', 'tony@stark.com', 'Spa Services and Accessibility', 'Hi, I would like to know if the spa services need to be pre-booked before arrival, and if the facility is wheelchair accessible.', 'READ');

-- Insert Bookings (One complete, one cancelled, one upcoming)
-- Let's make the dates relative to recent past and future to fit simulation
INSERT INTO bookings (id, customer_id, check_in_date, check_out_date, guests_count, children_count, total_days, base_amount, tax_amount, discount_amount, net_amount, status, created_at) VALUES 
(1, 1, '2026-07-10', '2026-07-14', 2, 0, 4, 720.0, 108.0, 20.0, 808.0, 'COMPLETED', '2026-07-05 10:00:00'),
(2, 2, '2026-07-15', '2026-07-17', 2, 1, 2, 500.0, 75.0, 75.0, 500.0, 'CONFIRMED', '2026-07-12 11:30:00'),
(3, 1, '2026-07-20', '2026-07-22', 1, 0, 2, 240.0, 36.0, 0.0, 276.0, 'PENDING', '2026-07-16 09:15:00');

-- Insert Booking Details mapping rooms to bookings
INSERT INTO booking_details (id, booking_id, room_id, price_per_night) VALUES 
(1, 1, 3, 180.0), -- Booking 1 uses Room 3 (Double)
(2, 2, 5, 250.0), -- Booking 2 uses Room 5 (Deluxe)
(3, 3, 1, 120.0); -- Booking 3 uses Room 1 (Single)

-- Update Room Statuses based on current bookings
UPDATE rooms SET status = 'BOOKED' WHERE id = 5;

-- Insert Payments
INSERT INTO payments (id, booking_id, amount, payment_date, payment_method, payment_status, transaction_id) VALUES 
(1, 1, 808.0, '2026-07-05 10:05:00', 'CARD', 'SUCCESS', 'TXN_9876543210'),
(2, 2, 500.0, '2026-07-12 11:35:00', 'UPI', 'SUCCESS', 'TXN_9876543211'),
(3, 3, 276.0, '2026-07-16 09:20:00', 'CARD', 'PENDING', 'TXN_9876543212');

-- Insert Reviews
INSERT INTO reviews (id, customer_id, room_id, rating, comment, review_date) VALUES 
(1, 1, 3, 4, 'Very comfortable stay, clean sheets and friendly receptionist service.', '2026-07-14 11:00:00'),
(2, 2, 5, 5, 'Absolutely spectacular! The deluxe room has stunning balcony views. Will come back!', '2026-07-17 09:00:00');

-- Update Average Ratings for Rooms based on reviews
UPDATE rooms SET average_rating = 4.0 WHERE id = 3;
UPDATE rooms SET average_rating = 5.0 WHERE id = 5;

-- Insert Notifications
INSERT INTO notifications (id, user_id, title, message, is_read) VALUES 
(1, 1, 'New Booking Received', 'Booking #3 has been requested by John Doe for Single Room 101.', 0),
(2, 1, 'Payment Alert', 'Payment of $500 received for Booking #2.', 0);
