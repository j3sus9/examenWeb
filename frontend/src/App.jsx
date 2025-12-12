import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Login from './components/Login';
import CreateReview from './components/CreateReview';
import ReviewList from './components/ReviewList';
import MapComponent from './components/MapComponent';
import axios from 'axios';

function App() {
  const { user, logout } = useAuth();
  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.get(`${apiUrl}/api/reviews`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  useEffect(() => {
    if (user) {
      fetchReviews();
    }
  }, [user]);

  if (!user) {
    return <Login />;
  }

  return (
    <div className="container">
      <header className="app-header">
        <h1 className="app-title">ReViews 🌍</h1>
        <div className="user-info">
          <span className="user-name">Hola, {user.nombre}</span>
          <button onClick={logout} className="btn btn-secondary">
            Cerrar Sesión
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginBottom: '2rem' }}>
        <div className="card">
          <CreateReview onReviewAdded={fetchReviews} />
        </div>
        <div className="card" style={{ padding: 0, overflow: 'hidden', height: '500px' }}>
          <MapComponent reviews={reviews} />
        </div>
      </div>
      
      <ReviewList reviews={reviews} />
    </div>
  );
}

export default App;
