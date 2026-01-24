const User = require('../models/User');
const University = require('../models/University');

/**
 * @desc    Get user profile
 * @route   GET /api/users/profile
 * @access  Private
 */
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-__v')
      .populate('savedUniversities', 'name country ranking location');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      user: user
    });

  } catch (error) {
    console.error('Get Profile Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching profile',
      error: error.message
    });
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/users/profile
 * @access  Private
 */
exports.updateProfile = async (req, res) => {
  try {
    const {
      name,
      profile
    } = req.body;

    // Build update object
    const updateData = {};
    
    if (name) updateData.name = name;
    if (profile) updateData.profile = { ...req.user.profile, ...profile };

    // Update user
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { 
        new: true, 
        runValidators: true 
      }
    ).select('-__v');

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: updatedUser
    });

  } catch (error) {
    console.error('Update Profile Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile',
      error: error.message
    });
  }
};

/**
 * @desc    Save/Favorite a university
 * @route   POST /api/users/save-university
 * @access  Private (Student only)
 */
exports.saveUniversity = async (req, res) => {
  try {
    const { universityId } = req.body;

    if (!universityId) {
      return res.status(400).json({
        success: false,
        message: 'University ID is required'
      });
    }

    // Check if university exists
    const university = await University.findById(universityId);
    if (!university) {
      return res.status(404).json({
        success: false,
        message: 'University not found'
      });
    }

    const user = await User.findById(req.user._id);

    // Check if already saved
    if (user.savedUniversities.includes(universityId)) {
      return res.status(400).json({
        success: false,
        message: 'University is already in your favorites'
      });
    }

    // Add to saved universities
    user.savedUniversities.push(universityId);
    await user.save();

    res.status(200).json({
      success: true,
      message: 'University added to favorites',
      savedUniversities: user.savedUniversities
    });

  } catch (error) {
    console.error('Save University Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to save university',
      error: error.message
    });
  }
};

/**
 * @desc    Remove university from favorites
 * @route   DELETE /api/users/save-university/:universityId
 * @access  Private (Student only)
 */
exports.removeSavedUniversity = async (req, res) => {
  try {
    const { universityId } = req.params;

    const user = await User.findById(req.user._id);

    // Check if university is in saved list
    if (!user.savedUniversities.includes(universityId)) {
      return res.status(400).json({
        success: false,
        message: 'University is not in your favorites'
      });
    }

    // Remove from saved universities
    user.savedUniversities = user.savedUniversities.filter(
      id => id.toString() !== universityId
    );
    await user.save();

    res.status(200).json({
      success: true,
      message: 'University removed from favorites',
      savedUniversities: user.savedUniversities
    });

  } catch (error) {
    console.error('Remove Saved University Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to remove university',
      error: error.message
    });
  }
};

/**
 * @desc    Get all saved/favorite universities
 * @route   GET /api/users/saved-universities
 * @access  Private (Student only)
 */
exports.getSavedUniversities = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('savedUniversities');

    res.status(200).json({
      success: true,
      count: user.savedUniversities.length,
      universities: user.savedUniversities
    });

  } catch (error) {
    console.error('Get Saved Universities Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch saved universities',
      error: error.message
    });
  }
};