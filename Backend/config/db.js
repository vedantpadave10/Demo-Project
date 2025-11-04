import mysql from 'mysql2';

export const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'cdac',
  database: 'bus_ticket_booking'
});

db.connect(err => {
  if (err) console.error('DB Connection Failed:', err);
  else console.log('Connected to MySQL database');
});
