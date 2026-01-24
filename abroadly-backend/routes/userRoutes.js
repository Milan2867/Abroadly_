const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/authMiddleware');
const { isStudent } = require('../middleware/roleMiddleware');

/**
 * User Profile Routes
 * Base URL: /api/users
 * All routes require authentication
 */

// @route   GET /api/users/profile
// @desc    Get current user's profile
// @access  Private
router.get('/profile', verifyToken, userController.getProfile);

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', verifyToken, userController.updateProfile);

// @route   POST /api/users/save-university
// @desc    Save/Favorite a university
// @access  Private (Student only)
router.post('/save-university', verifyToken, isStudent, userController.saveUniversity);

// @route   DELETE /api/users/save-university/:universityId
// @desc    Remove university from favorites
// @access  Private (Student only)
router.delete('/save-university/:universityId', verifyToken, isStudent, userController.removeSavedUniversity);

// @route   GET /api/users/saved-universities
// @desc    Get all saved/favorite universities
// @access  Private (Student only)
router.get('/saved-universities', verifyToken, isStudent, userController.getSavedUniversities);

module.exports = router;