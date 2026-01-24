const mongoose = require('mongoose');

/**
 * User Schema for Abroadly Platform
 * Stores student and admin information
 */
const userSchema = new mongoose.Schema({
  // Firebase UID for authentication
  firebaseUid: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  
  // Basic Information
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  
  // User Role
  role: {
    type: String,
    enum: ['student', 'admin', 'university'],
    default: 'student'
  },
  
  // Student Profile Information
  profile: {
    phone: {
      type: String,
      trim: true
    },
    country: {
      type: String,
      trim: true
    },
    dateOfBirth: {
      type: Date
    },
    // Academic Information
    education: {
      highestDegree: String,
      fieldOfStudy: String,
      gpa: Number,
      gradYear: Number
    },
    // Study Abroad Preferences
    interestedCountries: [{
      type: String,
      trim: true
    }],
    preferredCourses: [{
      type: String,
      trim: true
    }],
    budget: {
      min: Number,
      max: Number,
      currency: {
        type: String,
        default: 'USD'
      }
    },
    // English Test Scores
    englishTest: {
      testType: {
        type: String,
        enum: ['IELTS', 'TOEFL', 'PTE', 'Duolingo', 'None']
      },
      score: Number,
      testDate: Date
    }
  },
  
  // Saved Universities (Favorites)
  savedUniversities: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'University'
  }],
  
  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Automatically manages createdAt and updatedAt
});

// Index for faster queries
userSchema.index({ email: 1, role: 1 });
userSchema.index({ createdAt: -1 });

// Update the updatedAt field before saving
userSchema.pre('save', function() {
  this.updatedAt = Date.now();
});

// Instance method to get public profile
userSchema.methods.getPublicProfile = function() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    role: this.role,
    profile: this.profile,
    savedUniversities: this.savedUniversities,
    createdAt: this.createdAt
  };
};

// Export model with check to prevent overwrite error
module.exports = mongoose.models.User || mongoose.model('User', userSchema);