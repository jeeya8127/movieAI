import axios from 'axios';

// Ensure your API KEY is here (Hardcoded or import.meta.env)
const API_KEY = import.meta.env.VITE_TMDB_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';


// 1. Get Details for ONE movie (The one causing your error!)
export const getMovieDetails = async (movieId) => {
    try {
        const response = await axios.get(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`);
        return {
            id: response.data.id,
            title: response.data.title,
            poster: response.data.poster_path ? `${IMAGE_URL}${response.data.poster_path}` : "https://via.placeholder.com/500x750",
            rating: response.data.vote_average,
            overview: response.data.overview // Added overview for the details page
        };
    } catch (error) {
        console.error("Error fetching details:", error);
        return null;
    }
};

// 2. Get Popular Movies
export const getPopularMovies = async (page) => {
    const apiPage1 = (page * 2) - 1;
    const apiPage2 = page * 2;
    try {
        const [response1, response2] = await Promise.all([
            axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${apiPage1}`),
            axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${apiPage2}`)
        ]);
        const allMovies = [...response1.data.results, ...response2.data.results];
        return allMovies.slice(0, 25).map(movie => ({
            id: movie.id,
            title: movie.title,
            poster: movie.poster_path ? `${IMAGE_URL}${movie.poster_path}` : "https://via.placeholder.com/500x750",
            rating: movie.vote_average
        }));
    } catch (error) {
        console.error("Error fetching popular:", error);
        return [];
    }
};

// 3. Search Movies
export const searchMovies = async (query) => {
    try {
        const response = await axios.get(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
        return response.data.results.map(movie => ({
            id: movie.id,
            title: movie.title,
            poster: movie.poster_path ? `${IMAGE_URL}${movie.poster_path}` : "https://via.placeholder.com/500x750",
            rating: movie.vote_average
        }));
    } catch (error) {
        console.error("Error searching movies:", error);
        return [];
    }
};

// 4. Get Recommendations (New)
export const getRecommendations = async (movieId) => {
    try {
        const endpoint = movieId 
            ? `${BASE_URL}/movie/${movieId}/recommendations?api_key=${API_KEY}`
            : `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`;
        
        const response = await axios.get(endpoint);
        return response.data.results.map(movie => ({
            id: movie.id,
            title: movie.title,
            poster: movie.poster_path ? `${IMAGE_URL}${movie.poster_path}` : "https://via.placeholder.com/500x750",
            rating: movie.vote_average
        }));
    } catch (error) {
        console.error("Error fetching recommendations:", error);
        return [];
    }
};