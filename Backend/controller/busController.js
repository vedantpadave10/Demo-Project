import { db } from '../config/db.js';

// Get all buses
export const getAllBuses = (req, res) => {
  db.query('SELECT * FROM buses', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Search buses by source & destination
export const searchBuses = (req, res) => {
  const { from, to } = req.body;
  const query = 'SELECT * FROM buses WHERE source = ? AND destination = ?';
  db.query(query, [from, to], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};
