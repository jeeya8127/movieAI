import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/tmdb';
import axios from 'axios'; // Axios zaroori hai

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetail = async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    };
    fetchDetail();
  }, [id]);
// MovieDetail.jsx mein handleSubmitReview update karo
const handleSubmitReview = async (e) => {
  e.preventDefault();
  const token = JSON.parse(localStorage.getItem('user'))?.token;

  const reviewData = {
    movieId: id,
    movieTitle: movie.title,
    posterPath: movie.poster_path,
    rating: Number(rating),
    comment: review // Textarea ki value
  };

  try {
    // URL check kar, ye 'postReview' wale route ka hona chahiye
    await axios.post('http://localhost:5000/api/movies/review', reviewData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Review dusre document mein save ho gaya!");
    navigate('/profile');
  } catch (err) {
    alert("Review save nahi hua, backend route check kar!");
  }
};

  if (!movie) return <h2 style={{color: 'white', textAlign: 'center', marginTop: '50px'}}>Loading...</h2>;

  return (
    <div className="detail-container" style={{padding: '20px', color: 'white'}}>
      <button className="back-btn" onClick={() => navigate(-1)} style={{marginBottom: '20px', cursor: 'pointer'}}>← Back</button>
      
      <div className="detail-content" style={{display: 'flex', gap: '40px', flexWrap: 'wrap'}}>
        <img 
          src={movie.poster || `https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
          alt={movie.title} 
          className="detail-poster" 
          style={{width: '300px', borderRadius: '10px', boxShadow: '0 0 20px rgba(0,0,0,0.5)'}}
        />
        
        <div className="detail-info" style={{flex: '1', minWidth: '300px'}}>
          <h1 style={{fontSize: '3rem', margin: '0 0 10px 0'}}>{movie.title}</h1>
          <p style={{color: '#ccc', fontSize: '1.1rem', lineHeight: '1.6'}}>{movie.overview || "No description available."}</p>
          <div className="rating-badge" style={{background: '#ffad19', color: 'black', padding: '5px 10px', borderRadius: '5px', fontWeight: 'bold', display: 'inline-block', marginBottom: '20px'}}>
            TMDB Rating: {movie.rating?.toFixed(1) || movie.vote_average?.toFixed(1)}
          </div>
          
          <div className="review-section" style={{background: '#1a1a1a', padding: '20px', borderRadius: '10px', border: '1px solid #333'}}>
            <h3>Your Rating & Review</h3>
            
            <div style={{marginBottom: '15px'}}>
              <label>Rating: </label>
              <select 
                value={rating} 
                onChange={(e) => setRating(e.target.value)}
                style={{padding: '8px', marginLeft: '10px', background: '#333', color: 'white', border: '1px solid #555', borderRadius: '4px'}}
              >
                {[1,2,3,4,5,6,7,8,9,10].map(num => (
                  <option key={num} value={num}>{num} Stars</option>
                ))}
              </select>
            </div>

            <textarea 
              placeholder="What did you think of this movie?" 
              value={review}
              onChange={(e) => setReview(e.target.value)}
              style={{width: '100%', height: '100px', padding: '10px', background: '#222', color: 'white', border: '1px solid #444', borderRadius: '5px', marginBottom: '15px', resize: 'none'}}
            />
            <button 
              onClick={handleSubmitReview}
              style={{background: '#e50914', color: 'white', border: 'none', padding: '10px 25px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'}}
            >
              Submit to Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;