const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register Logic
exports.registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: "Email already registered" });

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Save to DB
        const newUser = await User.create({ username, email, password: hashedPassword });
        
        res.status(201).json({ message: "User created!", user: { id: newUser._id, username: newUser.username } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Login Logic

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Yahan 'User' use ho raha hai, isliye upar import hona chahiye
        const user = await User.findOne({ email }); 

        if (user && (await bcrypt.compare(password, user.password))) {
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
            res.json({ 
                token, 
                username: user.username, 
                email: user.email 
            });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (err) {
        // Agar import nahi hoga, toh control yahan aayega aur "user is not defined" error dega
        res.status(500).json({ message: err.message }); 
    }
};