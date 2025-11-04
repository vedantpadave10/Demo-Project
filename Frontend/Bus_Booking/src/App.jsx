// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppNavbar from './components/Navbar.jsx'; // Using the component name AppNavbar from the snippet
import Home from './pages/Home.jsx';
import AboutUs from './pages/aboutus.jsx';
import Login from './pages/login.jsx';
import Signup from './pages/signup.jsx';
import BusSearch from './pages/busSearch.jsx';
import MyBookings from './pages/myBookings.jsx';

function App() {
  return (
    <BrowserRouter>
      {/* Navbar stays on top across all routes */}
      <AppNavbar /> 
      <main className="pb-5"> {/* Add padding bottom for content */}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/search" element={<BusSearch />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Protected Routes (MyBookings component handles the auth check internally) */}
          <Route path="/mybookings" element={<MyBookings />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;