-- PostgreSQL Database Schema for CareStep Premium Healthcare Portal
-- Enabling PostGIS extension for location-based query calculations
CREATE EXTENSION IF NOT EXISTS postgis;

-- 1. Users table (Patients & Admins)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50) NOT NULL,
    role VARCHAR(50) DEFAULT 'patient', -- 'patient', 'admin'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Doctors table (Home visits)
CREATE TABLE doctors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    photo_url TEXT,
    specialization VARCHAR(255) NOT NULL,
    experience_years INT NOT NULL,
    languages VARCHAR(255)[] NOT NULL, -- Array of languages
    consultation_charges DECIMAL(10,2) NOT NULL,
    availability_hours TEXT NOT NULL,
    rating DECIMAL(3,2) DEFAULT 5.00,
    coordinates GEOMETRY(Point, 4326), -- PostGIS Spatial Coordinate (SRID 4326 for WGS 84)
    is_approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Caretakers table (Elderly care)
CREATE TABLE caretakers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    photo_url TEXT,
    skills VARCHAR(255)[] NOT NULL, -- Array of skills (e.g., 'dementia care', 'mobility assistance')
    languages VARCHAR(255)[] NOT NULL,
    experience_years INT NOT NULL,
    certifications VARCHAR(255)[] NOT NULL,
    price_daily DECIMAL(10,2) NOT NULL,
    price_weekly DECIMAL(10,2) NOT NULL,
    price_monthly DECIMAL(10,2) NOT NULL,
    specialization VARCHAR(255) DEFAULT 'elder_care',
    is_available BOOLEAN DEFAULT TRUE,
    rating DECIMAL(3,2) DEFAULT 5.00,
    coordinates GEOMETRY(Point, 4326),
    is_approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Blood Banks table
CREATE TABLE blood_banks (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    contact VARCHAR(50) NOT NULL,
    coordinates GEOMETRY(Point, 4326),
    is_open BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Blood Bank Inventory table
CREATE TABLE blood_inventory (
    blood_bank_id INT REFERENCES blood_banks(id) ON DELETE CASCADE,
    blood_group VARCHAR(5) NOT NULL, -- 'A+', 'O-', etc.
    stock_liters DECIMAL(8,2) DEFAULT 0.00,
    PRIMARY KEY (blood_bank_id, blood_group)
);

-- 6. Blood Requests table (Urgent requirements)
CREATE TABLE blood_requests (
    id SERIAL PRIMARY KEY,
    patient_name VARCHAR(255) NOT NULL,
    blood_group VARCHAR(5) NOT NULL,
    urgency_level VARCHAR(20) DEFAULT 'normal', -- 'normal', 'emergency'
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'matched', 'fulfilled'
    contact VARCHAR(50) NOT NULL,
    coordinates GEOMETRY(Point, 4326),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Donors table
CREATE TABLE donors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    blood_group VARCHAR(5) NOT NULL,
    contact VARCHAR(50) NOT NULL,
    coordinates GEOMETRY(Point, 4326),
    last_donation_date DATE,
    is_eligible BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Appointments table (For booking home doctor / hiring caretaker / home donation)
CREATE TABLE appointments (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    service_type VARCHAR(50) NOT NULL, -- 'doctor', 'caretaker', 'donation'
    service_id INT NOT NULL, -- References doctors.id, caretakers.id, etc.
    patient_name VARCHAR(255) NOT NULL,
    patient_age INT NOT NULL,
    symptoms TEXT,
    date DATE NOT NULL,
    time VARCHAR(50) NOT NULL,
    is_emergency BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'confirmed', 'completed', 'cancelled'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. Reviews table
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    target_type VARCHAR(50) NOT NULL, -- 'doctor', 'caretaker'
    target_id INT NOT NULL,
    reviewer_name VARCHAR(255) NOT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. Emergency SOS Alerts
CREATE TABLE emergency_alerts (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    coordinates GEOMETRY(Point, 4326) NOT NULL,
    contact_phone VARCHAR(50) NOT NULL,
    type VARCHAR(50) DEFAULT 'SOS', -- 'SOS', 'ambulance', 'doctor'
    status VARCHAR(50) DEFAULT 'dispatched', -- 'dispatched', 'resolved'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- INDEXES & PERFORMANCE OPTIMIZATIONS
-- ==========================================
-- Spatial Indexing on coordinates (vital for location-based distance sorting)
CREATE INDEX idx_doctors_geom ON doctors USING GIST(coordinates);
CREATE INDEX idx_caretakers_geom ON caretakers USING GIST(coordinates);
CREATE INDEX idx_blood_banks_geom ON blood_banks USING GIST(coordinates);
CREATE INDEX idx_donors_geom ON donors USING GIST(coordinates);
CREATE INDEX idx_blood_requests_geom ON blood_requests USING GIST(coordinates);
CREATE INDEX idx_emergency_alerts_geom ON emergency_alerts USING GIST(coordinates);

-- B-Tree index on fields frequently used in WHERE conditions
CREATE INDEX idx_appointments_user ON appointments(user_id);
CREATE INDEX idx_blood_inventory_group ON blood_inventory(blood_group);

-- ==========================================
-- EXAMPLE GEOLOCATION QUERY USING POSTGIS
-- ==========================================
-- Query to find nearest blood banks having O- negative stock within 15 km, sorted by distance
-- SELECT bb.name, bb.address, bb.contact, ST_Distance(bb.coordinates, ST_MakePoint(longitude, latitude)::geography) / 1000 AS distance_km
-- FROM blood_banks bb
-- JOIN blood_inventory bi ON bb.id = bi.blood_bank_id
-- WHERE bi.blood_group = 'O-' AND bi.stock_liters > 0
--   AND ST_DWithin(bb.coordinates, ST_MakePoint(longitude, latitude)::geography, 15000) -- distance in meters
-- ORDER BY distance_km ASC;
