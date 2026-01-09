const Review = require('../models/review'); 

// Backend mein aisa hona chahiye:
exports.addRating = async (req, res) => {
    try {
        const { movieId, rating, comment, movieTitle, posterPath } = req.body;
        const userId = req.user.id; // Protect middleware se

        const updatedReview = await Review.findOneAndUpdate(
            { userId, movieId },
            { rating, comment, movieTitle, posterPath }, // <--- Comment yahan hona chahiye
            { new: true, upsert: true }
        );
        res.status(200).json(updatedReview);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// ratingController.js

exports.postReview = async (req, res) => {
    try {
        const { movieId, comment, rating, movieTitle, posterPath } = req.body;
        const userId = req.user._id || req.user; 

        // Naya document banayega 'reviews' collection mein
        const newReview = new Review({
            userId,
            movieId,
            movieTitle,
            posterPath,
            rating,
            comment // Yeh 'review.js' model mein save hoga
        });

        await newReview.save(); 
        res.status(201).json({ message: "Review saved in separate document!" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ratingController.js mein ye function add karo

exports.getUserReviews = async (req, res) => {
    try {
        // req.user check karo, ye 'protect' middleware se aana chahiye
        const userId = req.user._id || req.user;

        if (!userId) {
            return res.status(401).json({ message: "User not authorized" });
        }

        // Database se data nikalo
        const reviews = await Review.find({ userId }).sort({ createdAt: -1 });
        
        // Response bhejo
        res.status(200).json(reviews);
    } catch (err) {
        console.error("GET REVIEWS ERROR:", err.message);
        res.status(500).json({ message: "Server error: " + err.message });
    }
};