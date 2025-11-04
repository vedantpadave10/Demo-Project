// src/services/api.js [cite: 44, 45]
import axios from 'axios';

// 1. Base URL for your backend (Your backend runs on port 5500 by default [cite: 212])
const API = axios.create({
  baseURL: 'http://localhost:5500/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Set up an interceptor to include the token for protected routes
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    // Backend expects 'Authorization' header in the format: Bearer <token> [cite: 161]
    config.headers.Authorization = `Bearer ${token}`; 
  }
  return config;
});

// 3. Define unauthenticated API calls (AuthRoutes)
export const authApi = {
  signup: (userData) => API.post('/auth/signup', userData), // POST /api/auth/signup [cite: 181, 71]
  login: (credentials) => API.post('/auth/login', credentials), // POST /api/auth/login [cite: 182, 80]
};

// 4. Define API calls for Buses (BusRoutes)
export const busApi = {
  getAllBuses: () => API.get('/buses'), // GET /api/buses [cite: 137]
  searchBuses: (searchData) => API.post('/buses/search', searchData), // POST /api/buses/search [cite: 141]
};

// 5. Define protected API calls for Bookings (BookingRoutes)
export const bookingApi = {
  bookTicket: (bookingData) => API.post('/bookings/book', bookingData), // POST /api/bookings/book (Requires verifyToken) [cite: 192, 94]
  getMyBookings: () => API.get('/bookings/mybookings'), // GET /api/bookings/mybookings (Requires verifyToken) [cite: 193, 114]
};