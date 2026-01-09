import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const UserDashboard = () => {
  const [activity, setActivity] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchMyReviews = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/movies/my-reviews', {
          headers: { Authorization: `Bearer ${user?.token}` }
        });
        setActivity(res.data);
      } catch (err) {
        console.error("Error fetching reviews:", err);
      }
    };

    if (user?.token) fetchMyReviews();
  }, [user?.token]);

  // FIX: Force background color to black and text to white to avoid invisible text
  return (
    <div className="dashboard-container" style={{
      padding: '40px', 
      backgroundColor: '#141414', // Netflix style dark background
      color: 'white', 
      minHeight: '100vh'
    }}>
      <h1 style={{ marginBottom: '10px' }}>
        User Profile: <span style={{color: '#e50914'}}>{user?.username || 'Guest'}</span>
      </h1>
      <h2 style={{ borderBottom: '2px solid #333', paddingBottom: '10px', marginBottom: '30px' }}>
        My Reviews & Ratings
      </h2>
      
      {activity.length === 0 ? (
        <p style={{color: '#888'}}>No reviews found. Go rate some movies!</p>
      ) : (
        <div className="activity-grid" style={{
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '20px'
        }}>
          {activity.map((item) => (
            <div key={item._id} style={{
              background: '#222', 
              padding: '15px', 
              borderRadius: '10px', 
              display: 'flex', 
              gap: '15px', 
              border: '1px solid #333',
              boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
            }}>
              <img 
                src={`https://image.tmdb.org/t/p/w200${item.posterPath}`} 
                alt={item.movieTitle} 
                style={{width: '90px', height: '130px', borderRadius: '5px', cursor: 'pointer', objectFit: 'cover'}}
                onClick={() => navigate(`/movie/${item.movieId}`)} 
                onError={(e) => { e.target.src = 'https://via.placeholder.com/200x300?text=No+Poster'; }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{margin: '0 0 5px 0', color: '#fff', fontSize: '1.2rem'}}>{item.movieTitle}</h4>
                <div style={{color: '#ffd700', fontSize: '1rem', marginBottom: '8px'}}>
                  {/* Rating display fix: shows stars based on rating */}
                  {'★'.repeat(Math.min(5, Math.max(0, Math.floor(item.rating / 2))))} 
                  <span style={{color: '#fff', marginLeft: '5px'}}>({item.rating}/10)</span>
                </div>
                <p style={{
                  fontSize: '0.9rem', 
                  color: '#ccc', 
                  fontStyle: 'italic', 
                  background: '#1a1a1a', 
                  padding: '8px', 
                  borderRadius: '5px',
                  margin: '5px 0'
                }}>
                  "{item.comment || 'No comment provided'}"
                </p>
                <small style={{color: '#777', display: 'block', marginTop: '10px'}}>
                  Reviewed on: {new Date(item.createdAt).toLocaleDateString()}
                </small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;