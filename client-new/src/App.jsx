import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import Pages
import Home from './pages/home';              // <--- The file you just wrote
import Login from './pages/login'; 
import MovieDetail from './pages/movieDetails';
import UserDashboard from './pages/userDashboard'; 

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    // 1. Page refresh hote hi LocalStorage check karo
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      const foundUser = JSON.parse(loggedInUser);
      setUser(foundUser); // 2. Agar user mila toh state mein wapis daal do
    }
  }, []);

  const handleLogout = () => {
  localStorage.removeItem('user'); // LocalStorage saaf karo
  setUser(null); // State khaali karo
  navigate('/login');
};

  return (
    <Router>
      <Routes>
        {/* Pass user and logout function to Home */}
        <Route 
            path="/" 
            element={user ? <Home user={user} handleLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/profile" element={<UserDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;