import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPopularMovies, searchMovies, getRecommendations } from '../services/tmdb'; 
import MovieCard from '../components/movieCard'; 

const Home = ({ user, handleLogout }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewTitle, setViewTitle] = useState("Trending Movies");
  const navigate = useNavigate();

  // Helper: Fetch Popular for a specific page
  const fetchPopular = async (pageNum) => {
    setLoading(true);
    const data = await getPopularMovies(pageNum);
    setMovies(data);
    setViewTitle("Trending Movies");
    setLoading(false);
  };

  // ✅ HANDLES "HOME" CLICK (Resets to Trending)
  const handleHome = () => {
    setSearchTerm("");      
    setPage(1);             
    setViewTitle("Trending Movies"); 
    fetchPopular(1);        
  };

  // ✅ HANDLES "RECOMMENDATIONS" CLICK
  const handleGetRecommendations = async () => {
    setLoading(true);
    setSearchTerm("");
    const data = await getRecommendations(null); 
    setMovies(data);
    setViewTitle("Recommended For You");
    setLoading(false);
  };

  // ✅ HANDLES SEARCH & PAGE CHANGES
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchTerm.trim()) {
        setLoading(true);
        try {
          const results = await searchMovies(searchTerm);
          setMovies(results);
          setViewTitle(`Results for "${searchTerm}"`);
        } catch (error) { console.error(error); }
        setLoading(false);
      } else {
        if (viewTitle !== "Recommended For You") {
           fetchPopular(page);
        }
      }
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm, page]);

  return (
    <div className="app-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo" onClick={handleHome} style={{cursor: 'pointer'}}>MovieAI</div>
          <span className="nav-home-link" onClick={handleHome}>Home</span>
          <span className="nav-home-link" onClick={handleGetRecommendations}>Recommendations</span>
        </div>

        <div className="nav-search">
          <input 
            type="text" 
            placeholder="Search movies..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="nav-right">
          <span 
            className="user-greeting" 
            onClick={() => navigate('/profile')} 
            style={{cursor: 'pointer', textDecoration: 'underline'}}
          >
            Hello, {user?.username}
          </span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* MOVIE GRID CONTENT */}
      <main className="content">
        <h1>{viewTitle}</h1>
        
        {/* Pagination (Only for Trending) */}
        {viewTitle === "Trending Movies" && (
          <div className="pagination">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="page-btn">Previous</button>
            <button onClick={() => setPage(p => p + 1)} className="page-btn">Next</button>
          </div>
        )}

        {loading ? <p>Loading...</p> : (
          <div className="movie-grid">
            {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;