import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import axios from 'axios';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleRate = async (num) => {
    const userData = JSON.parse(localStorage.getItem('user'));
    const token = userData?.token;

    try {
      await axios.post('http://localhost:5000/api/movies/rate', 
        { 
          movieId: movie.id, 
          rating: num,
          movieTitle: movie.title,
          posterPath: movie.poster_path 
        }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Rating Saved!");
    } catch (err) {
      console.log("Error saving rating");
    }
  };

  return (
    <div className="movie-card" style={{ background: '#1a1a1a', borderRadius: '10px', overflow: 'hidden', cursor: 'default' }}>
      
      {/* --- POSTER AREA (CLICKABLE) --- */}
      <div 
        onClick={() => navigate(`/movie/${movie.id}`)} 
        style={{ cursor: 'pointer', overflow: 'hidden' }}
      >
        <img 
          src={
    movie.poster_path 
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
      : movie.poster // Agar aapne database se 'poster' field bheja hai toh ye kaam karega
      ? movie.poster
      : 'https://via.placeholder.com/500x750?text=No+Poster' // Fallback image
  }
          alt={movie.title} 
          style={{ 
            width: '100%', 
            height: 'auto', 
            display: 'block',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
      </div>

      <div className="movie-info" style={{ padding: '15px' }}>
        {/* Title par click karke bhi detail page pe ja sakte ho */}
        <h3 
          onClick={() => navigate(`/movie/${movie.id}`)}
          style={{ fontSize: '1rem', margin: '0 0 10px 0', color: 'white', cursor: 'pointer' }}
        >
          {movie.title}
        </h3>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '10px' }}>
          <Star size={14} fill="#ffad19" color="#ffad19" />
          <span style={{ fontSize: '0.9rem', color: '#ffad19' }}>
            {movie.vote_average?.toFixed(1)}
          </span>
        </div>

        {/* Rating Buttons */}
        <div className="rating-options" style={{ display: 'flex', gap: '5px' }}>
          {[1, 2, 3, 4, 5].map((num) => (
            <button 
              key={num} 
              onClick={(e) => {
                e.stopPropagation(); // Yeh zaroori hai taaki sirf rating save ho, poster click na ho
                handleRate(num);
              }} 
              style={{ 
                fontSize: '0.7rem', 
                padding: '4px 8px', 
                cursor: 'pointer', 
                background: '#333', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px' 
              }}
            >
              {num}★
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
  

