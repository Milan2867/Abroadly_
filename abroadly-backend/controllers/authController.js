const User = require('../models/User');
const admin = require('../config/firebase');

/**
 * @desc    Register new user
 * @route   POST /api/auth/register
 * @access  Public
 */
exports.register = async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    // Validation
    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email, password, and name'
      });
    }

    // Check if user already exists in MongoDB
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Create user in Firebase Authentication
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name,
      emailVerified: false
    });

    // Save user to MongoDB
    const newUser = new User({
      firebaseUid: userRecord.uid,
      email,
      name,
      role: role || 'student',
      isEmailVerified: false
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        firebaseUid: newUser.firebaseUid,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role
      }
    });

  } catch (error) {
    console.error('Registration Error:', error);
    
    // Handle Firebase-specific errors
    if (error.code === 'auth/email-already-exists') {
      return res.status(400).json({
        success: false,
        message: 'Email is already registered in Firebase'
      });
    }
    
    if (error.code === 'auth/invalid-email') {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }
    
    if (error.code === 'auth/weak-password') {
      return res.status(400).json({
        success: false,
        message: 'Password should be at least 6 characters'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error.message
    });
  }
};

/**
 * @desc    Get current user info
 * @route   GET /api/auth/me
 * @access  Private
 */
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-__v')
      .populate('savedUniversities', 'name country ranking');

    res.status(200).json({
      success: true,
      user: user
    });

  } catch (error) {
    console.error('Get User Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user information',
      error: error.message
    });
  }
};

/**
 * @desc    Sync Firebase user to MongoDB (if not exists)
 * @route   POST /api/auth/sync
 * @access  Private
 */
exports.syncUser = async (req, res) => {
  try {
    const { firebaseUid, email, name } = req.body;

    // Check if user exists
    let user = await User.findOne({ firebaseUid });

    if (!user) {
      // Create new user in MongoDB
      user = new User({
        firebaseUid,
        email,
        name,
        role: 'student'
      });
      await user.save();
    }

    res.status(200).json({
      success: true,
      message: 'User synced successfully',
      user: user.getPublicProfile()
    });

  } catch (error) {
    console.error('Sync Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to sync user',
      error: error.message
    });
  }
};

/**
 * @desc    Delete user account
 * @route   DELETE /api/auth/delete
 * @access  Private
 */
exports.deleteAccount = async (req, res) => {
  try {
    const userId = req.user._id;
    const firebaseUid = req.user.firebaseUid;

    // Delete from MongoDB
    await User.findByIdAndDelete(userId);

    // Delete from Firebase
    await admin.auth().deleteUser(firebaseUid);

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully'
    });

  } catch (error) {
    console.error('Delete Account Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete account',
      error: error.message
    });
  }
};