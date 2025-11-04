// src/pages/MyBookings.jsx
import React, { useState, useEffect } from 'react';
import { Container, Table, Alert, Spinner } from 'react-bootstrap';
import { bookingApi } from '../services/api.js';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        // Calls the protected backend GET /api/bookings/mybookings [cite: 193]
        const response = await bookingApi.getMyBookings();
        setBookings(response.data);
      } catch (err) {
        // Handles errors like 'Invalid token' or server issues [cite: 175]
        const errorMessage = err.response?.data?.message || 'Failed to fetch bookings. Are you logged in?';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading your bookings...</p>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h3>My Ticket Bookings</h3>
      {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
      
      {bookings.length === 0 ? (
        <Alert variant="info" className="mt-3">You have no current bookings.</Alert>
      ) : (
        <Table striped bordered hover responsive className="mt-4">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Bus Name</th>
              <th>From</th>
              <th>To</th>
              <th>Seats</th>
              <th>Booking Date</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.busName}</td>
                <td>{booking.source}</td>
                <td>{booking.destination}</td>
                <td>{booking.seats}</td>
                {/* Note: bookingDate is a timestamp from the DB, may need formatting */}
                <td>{new Date(booking.bookingDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default MyBookings;