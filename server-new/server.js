const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const movieRoutes = require('./routes/movieRoutes');
// 1. Load Environment Variables (Must be at the very top)
dotenv.config();

// 2. Connect to MongoDB
connectDB();

const app = express();

// 3. Middleware
app.use(cors()); // Allows your React app (port 5173) to talk to this server
app.use(express.json()); // Allows the server to accept JSON data in the body

// 4. API Routes
// These link to your controller logic via the routes folder
app.use('/api/auth', require('./routes/authRoutes'));
// ... baaki imports ke neeche
app.use('/api/movies', movieRoutes);
// 5. Basic Test Route
app.get('/', (req, res) => {
    res.send("MovieAI Backend API is running...");
});

// 6. Global Error Handler (Optional but helpful)
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

// 7. Start Listening
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});