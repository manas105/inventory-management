import jwt from "jsonwebtoken";
import User from "../model/User.js";


const authMiddleware = async (req, res, next) => {
    try {
        // Check if authorization header exists
        if (!req.headers.authorization) {
            console.log('No authorization header found');
            return res.status(401).json({ success: false, message: 'No authorization token found' });
        }

        // Extract token
        const token = req.headers.authorization.split(' ')[1];
        if (!token) {
            console.log('No token found in authorization header');
            return res.status(401).json({ success: false, message: 'No token provided' });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded) {
            console.log('Invalid token format');
            return res.status(401).json({ success: false, message: 'Invalid token' });
        }

        // Find user
        const user = await User.findById(decoded.id);
        if (!user) {
            console.log('User not found for token');
            return res.status(401).json({ success: false, message: 'User not found' });
        }

        // Attach user to request and continue
        req.user = user;
        next();
    } catch (error) {
        console.error('Error in auth middleware:', error);
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ success: false, message: 'Invalid token' });
        }
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ success: false, message: 'Token expired' });
        }
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}

export default authMiddleware;
