// src/pages/Home.jsx
import React from 'react';
import { Container, Card, Button, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Container className="mt-5 text-center">
      <Card className="p-5 shadow-lg">
        <Card.Body>
          <h1 className="display-4">Welcome to BusTicket Booking System</h1>
          <p className="lead mt-3">
            Your reliable platform for booking bus tickets online. 
            Find the best routes, view available seats, and secure your journey quickly and easily.
          </p>
          <hr className="my-4" />
          <p>
            Start your journey planning now!
          </p>
          <Button variant="primary" size="lg" as={Link} to="/search">
            Search Available Buses
          </Button>
        </Card.Body>
      </Card>
      
      <Row className="mt-5">
        <Col md={4}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Quick Search</Card.Title>
              <Card.Text>
                Easily search buses by source and destination.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Secure Booking</Card.Title>
              <Card.Text>
                Book your tickets securely after logging into your account.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100">
            <Card.Body>
              <Card.Title>My Bookings</Card.Title>
              <Card.Text>
                View all your past and upcoming travel details in one place.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;