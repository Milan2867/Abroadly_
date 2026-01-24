const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const verifyToken = require('../middleware/authMiddleware');

/**
 * Authentication Routes
 * Base URL: /api/auth
 */

// @route   POST /api/auth/register
// @desc    Register a new user (Student/Admin/University)
// @access  Public
router.post('/register', authController.register);

// @route   GET /api/auth/me
// @desc    Get current logged-in user info
// @access  Private (requires token)
router.get('/me', verifyToken, authController.getMe);

// @route   POST /api/auth/sync
// @desc    Sync Firebase user with MongoDB
// @access  Private
router.post('/sync', verifyToken, authController.syncUser);

// @route   DELETE /api/auth/delete
// @desc    Delete user account permanently
// @access  Private
router.delete('/delete', verifyToken, authController.deleteAccount);

module.exports = router;