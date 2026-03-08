const User = require('../models/User');

/**
 * Register user (Save Firebase user in MongoDB)
 */
exports.register = async (req, res) => {
  try {

    const { email, name, role, firebaseUid } = req.body;

    if (!email || !name || !firebaseUid) {
      return res.status(400).json({
        success: false,
        message: "Email, name and firebaseUid required"
      });
    }

    const existingUser = await User.findOne({ firebaseUid });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    const newUser = new User({
      firebaseUid,
      email,
      name,
      role: role || "student",
      isEmailVerified: true
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: newUser
    });

  } catch (error) {

    console.error("Registration Error:", error);

    res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message
    });

  }
};


/**
 * Get current user
 */
exports.getMe = async (req, res) => {

  try {

    const user = await User.findById(req.user._id);

    res.status(200).json({
      success: true,
      user
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error fetching user"
    });

  }

};


/**
 * Sync Firebase user with MongoDB
 */
exports.syncUser = async (req, res) => {

  try {

    const { firebaseUid, email, name } = req.body;

    let user = await User.findOne({ firebaseUid });

    if (!user) {

      user = new User({
        firebaseUid,
        email,
        name,
        role: "student"
      });

      await user.save();
    }

    res.status(200).json({
      success: true,
      user
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Failed to sync user"
    });

  }

};


/**
 * Delete account
 */
exports.deleteAccount = async (req, res) => {

  try {

    await User.findByIdAndDelete(req.user._id);

    res.status(200).json({
      success: true,
      message: "Account deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Failed to delete account"
    });

  }

};