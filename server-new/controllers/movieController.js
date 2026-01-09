const User = require('../models/user');

exports.addToWatchlist = async (req, res) => {
    try {
        const { userId, movieId } = req.body;
        const user = await User.findById(userId);
        if (!user.watchlist.includes(movieId)) {
            user.watchlist.push(movieId);
            await user.save();
        }
        res.status(200).json({ message: "Added to Watchlist", watchlist: user.watchlist });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};