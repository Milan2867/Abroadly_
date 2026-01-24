const admin = require('../config/firebase');
const User = require('../models/User');

/**
 * Authentication Middleware
 * Verifies Firebase token and attaches user to request
 */
const verifyToken = async (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        success: false,
        message: 'No token provided. Please login first.' 
      });
    }

    // Extract token
    const token = authHeader.split('Bearer ')[1];

    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid token format' 
      });
    }

    // Verify Firebase token
    const decodedToken = await admin.auth().verifyIdToken(token);
    
    // Find user in MongoDB using Firebase UID
    const user = await User.findOne({ firebaseUid: decodedToken.uid })
      .select('-__v');
    
    if (!user) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found. Please register first.' 
      });
    }

    // Check if user account is active
    if (!user.isActive) {
      return res.status(403).json({ 
        success: false,
        message: 'Your account has been deactivated. Please contact support.' 
      });
    }

    // Attach user to request object
    req.user = user;
    req.firebaseUser = decodedToken;
    
    // Continue to next middleware/route
    next();

  } catch (error) {
    console.error('Authentication Error:', error.message);
    
    // Handle specific Firebase errors
    if (error.code === 'auth/id-token-expired') {
      return res.status(401).json({ 
        success: false,
        message: 'Token has expired. Please login again.' 
      });
    }
    
    if (error.code === 'auth/argument-error') {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid token provided.' 
      });
    }

    return res.status(401).json({ 
      success: false,
      message: 'Authentication failed. Invalid or expired token.',
      error: error.message 
    });
  }
};

module.exports = verifyToken;