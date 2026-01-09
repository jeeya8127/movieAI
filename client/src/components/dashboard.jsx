import React, { useEffect, useState } from 'react';
import { getMovieDetails } from '../../../client/src/services/tmdb';
import MovieCard from './movieCard';
import axios from 'axios';

const Dashboard = () => {
  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Inside Dashboard.jsx
const fetchRecommendations = async () => {
  try {
    const res = await api.get('/movies/recommend'); // Token is added automatically!
    const movieIds = res.data; 
    
    const movieDetails = await Promise.all(
      movieIds.map(id => getMovieDetails(id))
    );
    setRecommendedMovies(movieDetails);
  } catch (err) {
    console.error("Session expired or server error");
  }
};

    fetchRecommendations();
  }, []);

  if (loading) return <div className="loader">Finding movies you'll love...</div>;

  return (
    <div className="dashboard">
      <h1>Recommended For You</h1>
      <div className="movie-grid">
        {recommendedMovies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;