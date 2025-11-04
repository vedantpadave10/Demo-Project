// src/pages/AboutUs.jsx
import React from 'react';
import { Container, Card } from 'react-bootstrap';

const AboutUs = () => {
  return (
    <Container className="mt-5">
      <Card className="p-4 shadow">
        <Card.Body>
          <h2 className="mb-4">About the Online Bus Ticket System</h2>
          <p>
            This system was developed as a comprehensive solution for managing and booking bus tickets efficiently.
            It provides users with a seamless interface to search for buses based on their route preferences (source and destination).
          </p>
          <p>
            The platform is built using a modern technology stack:
          </p>
          <ul>
            <li>**Frontend:** React.js for a fast, responsive user interface, styled with React-Bootstrap.</li>
            [cite_start]<li>**Backend:** Node.js with Express, providing a robust RESTful API[cite: 13, 16, 22].</li>
            [cite_start]<li>**Database:** MySQL, used to store user data, bus information, and booking records[cite: 3, 6, 10].</li>
          </ul>
          <p className="mt-4">
            Our goal is to simplify the bus travel experience by providing accurate, real-time availability and secure booking confirmations.
          </p>
          <hr />
          <p className="text-muted">
            For support, please contact us at support@bustickets.com.
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AboutUs;