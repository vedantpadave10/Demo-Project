// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const AppNavbar = () => {
  const navigate = useNavigate();
  // State to track login status
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  // Update login status whenever local storage changes
  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem('token'));
    };
    
    // Simple way to listen for changes (in a real app, use a Context/Redux store)
    window.addEventListener('storage', handleStorageChange);
    // Initial check on load
    handleStorageChange();

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user'); // Assuming you save user data too
    setIsLoggedIn(false); // Update state
    navigate('/'); // Redirect to home page
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">BusTicket Booking</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link> {/* Corresponds to home.jsx [cite: 40] */}
            <Nav.Link as={Link} to="/search">Bus Search</Nav.Link> {/* Corresponds to busSearch.jsx [cite: 39] */}
            <Nav.Link as={Link} to="/aboutus">About Us</Nav.Link> {/* Corresponds to aboutus.jsx [cite: 38] */}
            {isLoggedIn && (
                <Nav.Link as={Link} to="/mybookings">My Bookings</Nav.Link> // Corresponds to myBookings.jsx [cite: 42]
            )}
          </Nav>
          <Nav>
            {isLoggedIn ? (
              <Button variant="outline-light" onClick={handleLogout}>Logout</Button>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link> {/* Corresponds to login.jsx [cite: 41] */}
                <Nav.Link as={Link} to="/signup">Signup</Nav.Link> {/* Corresponds to signup.jsx [cite: 43] */}
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;