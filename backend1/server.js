const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { spawn } = require('child_process');
const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/movieDB');

// Updated Schema to include fields used in your Home.js Community Feed
const ratingSchema = new mongoose.Schema({
  movieId: String,
  movieTitle: String, // Changed from 'title' to 'movieTitle' to match your Home.js
  rating: Number,
  text: String,       // Added for the review text
  poster_path: String, // Added for the movie image
  userName: String,    // Added for the @username display
  userId: String,
  timestamp: { type: Date, default: Date.now }
});

const Rating = mongoose.model('Rating', ratingSchema);

// --- NEW ROUTE: This fixes your 404 error ---
app.get('/api/reviews', async (req, res) => {
  try {
    const reviews = await Rating.find().sort({ timestamp: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Route for Recommendations
app.get('/api/recommend/:username', (req, res) => {
    const pythonProcess = spawn('python', ['recommend.py', req.params.username]);
    pythonProcess.stdout.on('data', (data) => {
        res.json({ recommendations: data.toString() });
    });
});

// Route to save a rating (Updated to match your handlePostReview logic)
// This MUST match exactly what you call in home.js
app.get('/api/reviews', async (req, res) => {
  try {
    const reviews = await Rating.find().sort({ timestamp: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Add this to your server.js (Node Backend)
app.get('/api/reviews/user/:userId', async (req, res) => {
  try {
    // Find reviews in MongoDB where userId matches the ID from React
    const userReviews = await Review.find({ userId: req.params.userId }).sort({ timestamp: -1 });
    res.json(userReviews);
  } catch (err) {
    res.status(500).json({ message: "Could not fetch user activity" });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));