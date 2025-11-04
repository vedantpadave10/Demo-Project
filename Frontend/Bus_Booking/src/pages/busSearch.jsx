// src/pages/BusSearch.jsx
import React, { useState } from 'react';
import { Form, Button, Container, Table, Alert, Card, Row, Col } from 'react-bootstrap';
import { busApi, bookingApi } from '../services/api.js';

const BusSearch = () => {
  const [searchData, setSearchData] = useState({ from: '', to: '' });
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Check if the user is logged in (for showing the booking button)
  const isLoggedIn = !!localStorage.getItem('token');

  const handleChange = (e) => {
    setSearchData({ ...searchData, [e.target.name]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    setBuses([]);

    try {
      // Calls the backend POST /api/buses/search 
      const response = await busApi.searchBuses(searchData);
      setBuses(response.data);
      if (response.data.length === 0) {
        setMessage('No buses found for this route.');
      }
    } catch (err) {
      setError('Failed to fetch buses.');
    } finally {
      setLoading(false);
    }
  };

  const handleBookTicket = async (busId) => {
    if (!isLoggedIn) {
        setError('Please log in to book a ticket.');
        return;
    }
    // Simplification: We assume booking 1 seat for this example
    const seatsToBook = 1; 

    try {
        // Calls the protected backend POST /api/bookings/book 
        const response = await bookingApi.bookTicket({ busId, seats: seatsToBook });
        
        // Show success message and booking ID [cite: 107, 108]
        setMessage(`Booking successful! ID: ${response.data.bookingId}`);
        setError('');
    } catch (err) {
        // Handles errors like not enough seats or invalid token
        const errorMessage = err.response?.data?.message || 'Booking failed. Please try again.';
        setError(errorMessage);
        setMessage('');
    }
  };

  return (
    <Container className="mt-4">
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Search Buses</Card.Title>
          <Form onSubmit={handleSearch}>
            <Row>
              <Col md={5}>
                <Form.Group className="mb-3" controlId="formSource">
                  <Form.Label>Source</Form.Label>
                  <Form.Control type="text" placeholder="From" name="from" value={searchData.from} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={5}>
                <Form.Group className="mb-3" controlId="formDestination">
                  <Form.Label>Destination</Form.Label>
                  <Form.Control type="text" placeholder="To" name="to" value={searchData.to} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={2} className="d-flex align-items-end">
                <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                  {loading ? 'Searching...' : 'Search'}
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger">{error}</Alert>}
      {message && <Alert variant="info">{message}</Alert>}

      {buses.length > 0 && (
        <>
          <h4 className="mb-3">Available Buses</h4>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Bus Name</th>
                <th>Source</th>
                <th>Destination</th>
                <th>Seats Available</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((bus) => (
                <tr key={bus.id}>
                  <td>{bus.name}</td>
                  <td>{bus.source}</td>
                  <td>{bus.destination}</td>
                  <td>{bus.seats}</td>
                  <td>
                    {isLoggedIn ? (
                      <Button variant="success" size="sm" onClick={() => handleBookTicket(bus.id)}>
                        Book 1 Seat
                      </Button>
                    ) : (
                      <Button variant="secondary" size="sm" disabled>
                        Log in to Book
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </>
      )}
    </Container>
  );
};

export default BusSearch;