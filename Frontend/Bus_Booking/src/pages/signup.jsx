// src/pages/Signup.jsx
import React, { useState } from 'react';
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../services/api.js';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      // Calls the backend POST /api/auth/signup 
      const response = await authApi.signup(formData);
      
      setMessage(response.data.message); // Displays 'User registered successfully' [cite: 76]
      setFormData({ name: '', email: '', password: '' }); // Clear form

      // Optional: Redirect to login after a short delay
      setTimeout(() => navigate('/login'), 2000); 
    } catch (err) {
      // Handles errors, like a duplicate email [cite: 75]
      const errorMessage = err.response?.data?.message || 'Registration failed. Try a different email.';
      setError(errorMessage);
    }
  };

  return (
    <Container className="d-flex justify-content-center mt-5">
      <Card style={{ width: '30rem' }}>
        <Card.Header as="h5" className="text-center">Create Account</Card.Header>
        <Card.Body>
          {message && <Alert variant="success">{message}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            
            <Form.Group className="mb-3" controlId="formBasicName">
              <Form.Label>Full Name</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Enter your name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control 
                type="email" 
                placeholder="Enter email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control 
                type="password" 
                placeholder="Password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </Form.Group>
            
            <Button variant="success" type="submit" className="w-100 mt-3">
              Sign Up
            </Button>
            <div className="text-center mt-2">
                Already have an account? <Link to="/login">Login here</Link>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Signup;