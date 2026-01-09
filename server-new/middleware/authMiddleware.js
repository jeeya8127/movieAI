const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            console.log("SERVER SECRET:", process.env.JWT_SECRET); // Terminal mein dekho kya aa raha hai
console.log("TOKEN FROM FRONTEND:", token);
            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // User ID ko request mein daal do
            req.user = decoded.id;
            next();
        } catch (error) {
            console.error("Token Error:", error.message);
            return res.status(401).json({ message: 'Token is not valid' });
        }
    } else {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }
};

module.exports = { protect };