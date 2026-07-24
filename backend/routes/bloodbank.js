import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// GET all blood banks, optionally sorted by distance using PostGIS and containing stock
router.get('/', async (req, res) => {
  const { lat, lng } = req.query;

  try {
    // 1. Fetch blood banks (and compute distance using PostGIS geography if coords available)
    let banksQuery = `
      SELECT id, name, address, contact, is_open
    `;
    const queryParams = [];
    if (lat && lng) {
      banksQuery += `, ST_Distance(coordinates, ST_MakePoint($1, $2)::geography) / 1000 AS distance_km`;
      queryParams.push(parseFloat(lng), parseFloat(lat));
    } else {
      banksQuery += `, 1.0 AS distance_km`;
    }
    banksQuery += ` FROM blood_banks ORDER BY ${lat && lng ? 'distance_km ASC' : 'name ASC'}`;

    const { rows: banks } = await pool.query(banksQuery, queryParams);

    // 2. Fetch inventory for each bank
    const banksWithStock = await Promise.all(banks.map(async (bank) => {
      const stockQuery = `SELECT blood_group, stock_liters FROM blood_inventory WHERE blood_bank_id = $1`;
      const { rows: stockRows } = await pool.query(stockQuery, [bank.id]);
      
      const stock = {};
      stockRows.forEach(item => {
        stock[item.blood_group] = parseFloat(item.stock_liters);
      });

      return {
        ...bank,
        stock
      };
    }));

    res.json(banksWithStock);
  } catch (error) {
    console.error('Error fetching blood banks:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET list of nearby eligible donors for matching
router.get('/donors', async (req, res) => {
  const { lat, lng, bloodGroup } = req.query;

  try {
    let query = `
      SELECT id, name, blood_group, is_eligible
    `;
    const queryParams = [];
    if (lat && lng) {
      query += `, ST_Distance(coordinates, ST_MakePoint($1, $2)::geography) / 1000 AS distance_km`;
      queryParams.push(parseFloat(lng), parseFloat(lat));
    }
    query += ` FROM donors WHERE is_eligible = true`;

    if (bloodGroup) {
      queryParams.push(bloodGroup);
      query += ` AND blood_group = $${queryParams.length}`;
    }

    if (lat && lng) {
      query += ` ORDER BY distance_km ASC`;
    }

    const { rows } = await pool.query(query, queryParams);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching donors:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST submit a blood request
router.post('/request', async (req, res) => {
  const { patientName, bloodGroup, urgencyLevel, contact, lat, lng } = req.body;

  try {
    const query = `
      INSERT INTO blood_requests (patient_name, blood_group, urgency_level, status, contact, coordinates)
      VALUES ($1, $2, $3, 'pending', $4, ST_MakePoint($5, $6))
      RETURNING *
    `;
    const { rows } = await pool.query(query, [
      patientName,
      bloodGroup,
      urgencyLevel || 'normal',
      contact,
      parseFloat(lng) || 77.5946,
      parseFloat(lat) || 12.9716
    ]);

    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('Error creating blood request:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT fulfill blood request (Admin API)
router.put('/request/:id/fulfill', async (req, res) => {
  const { id } = req.params;

  try {
    const query = `
      UPDATE blood_requests 
      SET status = 'fulfilled' 
      WHERE id = $1 
      RETURNING *
    `;
    const { rows } = await pool.query(query, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Request not found' });
    }

    res.json({ message: 'Request fulfilled successfully', request: rows[0] });
  } catch (error) {
    console.error('Error fulfilling blood request:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
