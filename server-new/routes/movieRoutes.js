const express = require('express');
const router = express.Router();
const { addToWatchlist } = require('../controllers/movieController');
// 1. Yahan 'getUserReviews' ko bhi add karo import mein
const { addRating, postReview, getUserReviews } = require('../controllers/ratingController'); 
const { protect } = require('../middleware/authMiddleware');
const Review = require('../models/review'); // 2. Review model yahan bhi import karna hoga niche wale route ke liye

// Routes
router.post('/watchlist', protect, addToWatchlist);
router.post('/rate', protect, addRating);
router.post('/review', protect, postReview); 

// 3. FIX: 'movieController' hata kar seedha 'getUserReviews' likho
router.get('/my-reviews', protect, getUserReviews);

// Movie reviews fetch karne ka route
router.get('/movie-reviews/:movieId', async (req, res) => {
    try {
        const publicReviews = await Review.find({ movieId: req.params.movieId }).sort({ createdAt: -1 });
        res.json(publicReviews);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;