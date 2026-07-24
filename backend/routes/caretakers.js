import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// GET all approved caretakers, optionally sorted by distance using PostGIS
router.get('/', async (req, res) => {
  const { lat, lng, skill } = req.query;

  try {
    let query = `
      SELECT id, name, photo_url, skills, languages, experience_years, certifications, price_daily, price_weekly, price_monthly, specialization, is_available, is_approved
    `;
    
    const queryParams = [];
    if (lat && lng) {
      query += `, ST_Distance(coordinates, ST_MakePoint($1, $2)::geography) / 1000 AS distance_km`;
      queryParams.push(parseFloat(lng), parseFloat(lat));
    } else {
      query += `, 1.5 AS distance_km`;
    }

    query += ` FROM caretakers WHERE is_approved = true`;

    if (skill && skill !== 'All') {
      queryParams.push(`%${skill}%`);
      query += ` AND array_to_string(skills, ',') ILIKE $${queryParams.length}`;
    }

    if (lat && lng) {
      query += ` ORDER BY distance_km ASC`;
    } else {
      query += ` ORDER BY rating DESC`;
    }

    const { rows } = await pool.query(query, queryParams);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching caretakers:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST register caretaker
router.post('/register', async (req, res) => {
  const { name, rate, specialization, certification, lat, lng } = req.body;

  try {
    const daily = parseFloat(rate) || 800;
    const weekly = daily * 6;
    const monthly = daily * 22;

    const query = `
      INSERT INTO caretakers (name, skills, languages, experience_years, certifications, price_daily, price_weekly, price_monthly, specialization, is_available, coordinates, is_approved)
      VALUES ($1, ARRAY['First Aid', 'Medication Tracking'], ARRAY['English', 'Hindi'], 5, ARRAY[$2], $3, $4, $5, $6, true, ST_MakePoint($7, $8), false)
      RETURNING *
    `;

    const { rows } = await pool.query(query, [
      name,
      certification || 'Certified Nursing Assistant (CNA)',
      daily,
      weekly,
      monthly,
      specialization || 'Elderly Care',
      parseFloat(lng) || 77.5946,
      parseFloat(lat) || 12.9716
    ]);

    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('Error registering caretaker:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT approve caretaker
router.put('/:id/approve', async (req, res) => {
  const { id } = req.params;

  try {
    const query = `
      UPDATE caretakers 
      SET is_approved = true 
      WHERE id = $1 
      RETURNING *
    `;
    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Caretaker not found' });
    }

    res.json({ message: 'Caretaker approved successfully', caretaker: rows[0] });
  } catch (error) {
    console.error('Error approving caretaker:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
