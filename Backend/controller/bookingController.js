import { db } from '../config/db.js';

// Book a ticket
export const bookTicket = (req, res) => {
  const userId = req.userId;
  const { busId, seats } = req.body;
  const query = 'INSERT INTO bookings (userId, busId, seats) VALUES (?, ?, ?)';
  db.query(query, [userId, busId, seats], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Booking successful', bookingId: result.insertId });
  });
};

// Get user's bookings
export const getMyBookings = (req, res) => {
  const userId = req.userId;
  const query = 'SELECT b.id, b.seats, bs.name AS busName, bs.source, bs.destination FROM bookings b JOIN buses bs ON b.busId = bs.id WHERE b.userId = ?';
  db.query(query, [userId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};
