import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// GET all approved doctors, optionally sorted by distance using PostGIS
router.get('/', async (req, res) => {
  const { lat, lng, spec } = req.query;

  try {
    let query = `
      SELECT id, name, photo_url, specialization, experience_years, languages, consultation_charges, availability_hours, rating, is_approved
    `;
    
    // If lat and lng are provided, use PostGIS to compute distance in km
    const queryParams = [];
    if (lat && lng) {
      query += `, ST_Distance(coordinates, ST_MakePoint($1, $2)::geography) / 1000 AS distance_km`;
      queryParams.push(parseFloat(lng), parseFloat(lat));
    } else {
      query += `, 1.2 AS distance_km`; // static fallback
    }

    query += ` FROM doctors WHERE is_approved = true`;

    if (spec && spec !== 'All') {
      queryParams.push(spec);
      query += ` AND specialization = $${queryParams.length}`;
    }

    if (lat && lng) {
      query += ` ORDER BY distance_km ASC`;
    } else {
      query += ` ORDER BY rating DESC`;
    }

    const { rows } = await pool.query(query, queryParams);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST register new doctor
router.post('/register', async (req, res) => {
  const { name, specialization, experience, charges, lat, lng } = req.body;

  try {
    const query = `
      INSERT INTO doctors (name, specialization, experience_years, languages, consultation_charges, availability_hours, coordinates, is_approved)
      VALUES ($1, $2, $3, ARRAY['English', 'Hindi', 'Kannada'], $4, 'Mon - Fri, 09:00 AM - 05:00 PM', ST_MakePoint($5, $6), false)
      RETURNING *
    `;
    
    const { rows } = await pool.query(query, [
      name,
      specialization,
      parseInt(experience) || 5,
      parseFloat(charges) || 1200,
      parseFloat(lng) || 77.5946,
      parseFloat(lat) || 12.9716
    ]);
    
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('Error registering doctor:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT approve doctor (Admin API)
router.put('/:id/approve', async (req, res) => {
  const { id } = req.params;

  try {
    const query = `
      UPDATE doctors 
      SET is_approved = true 
      WHERE id = $1 
      RETURNING *
    `;
    const { rows } = await pool.query(query, [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    
    res.json({ message: 'Doctor approved successfully', doctor: rows[0] });
  } catch (error) {
    console.error('Error approving doctor:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
