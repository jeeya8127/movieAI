const express = require('express');
const router = express.Router(); 

// In paths ko dhyan se check karo (Verify these paths)
const { registerUser, loginUser } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware'); // Check if file exists here
const User = require('../models/user'); // Check if file exists here

// 1. Public Routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// 2. Protected Profile Route (Compass Fetch)
router.get('/me', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user).select('-password'); 
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;