import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// GET active SOS alerts (Admin view)
router.get('/', async (req, res) => {
  try {
    const query = `
      SELECT id, ST_X(coordinates::geometry) AS lng, ST_Y(coordinates::geometry) AS lat, contact_phone, type, status, created_at 
      FROM emergency_alerts 
      ORDER BY created_at DESC
    `;
    const { rows } = await pool.query(query);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching emergency alerts:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST trigger new SOS emergency alert
router.post('/', async (req, res) => {
  const { lat, lng, phone, type } = req.body;

  try {
    const query = `
      INSERT INTO emergency_alerts (coordinates, contact_phone, type, status)
      VALUES (ST_MakePoint($1, $2), $3, $4, 'dispatched')
      RETURNING id, contact_phone, type, status, created_at
    `;
    const { rows } = await pool.query(query, [
      parseFloat(lng) || 77.5946,
      parseFloat(lat) || 12.9716,
      phone || '+91 80 2222 0108',
      type || 'SOS'
    ]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('Error creating SOS alert:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT resolve SOS alert
router.put('/:id/resolve', async (req, res) => {
  const { id } = req.params;

  try {
    const query = `
      UPDATE emergency_alerts 
      SET status = 'resolved' 
      WHERE id = $1 
      RETURNING *
    `;
    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'SOS Alert not found' });
    }

    res.json({ message: 'Emergency alert resolved successfully', alert: rows[0] });
  } catch (error) {
    console.error('Error resolving SOS alert:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
