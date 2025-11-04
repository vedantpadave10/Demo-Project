import { db } from '../config/db.js';
import jwt from 'jsonwebtoken';

// Signup API
export const signup = (req, res) => {
  const { name, email, password } = req.body;
  const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
  db.query(query, [name, email, password], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({ message: 'User registered successfully' });
  });
};

// Login API
export const login = (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM users WHERE email = ? AND password = ?';
  db.query(query, [email, password], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: result[0].id }, 'secret_key', { expiresIn: '1h' });
    res.json({ token, user: result[0] });
  });
};
