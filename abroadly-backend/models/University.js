const mongoose = require('mongoose');

/**
 * University Schema for Abroadly Platform
 * Stores university and program information
 */
const universitySchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: [true, 'University name is required'],
    trim: true,
    unique: true
  },
  
  country: {
    type: String,
    required: [true, 'Country is required'],
    trim: true
  },
  
  location: {
    city: {
      type: String,
      trim: true
    },
    state: {
      type: String,
      trim: true
    },
    zipCode: String
  },
  
  // Rankings
  ranking: {
    world: {
      type: Number,
      min: 1
    },
    national: {
      type: Number,
      min: 1
    },
    qs: Number,
    times: Number
  },
  
  // Programs/Courses Offered
  courses: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    degree: {
      type: String,
      enum: ['Bachelor', 'Master', 'PhD', 'Diploma', 'Certificate'],
      required: true
    },
    department: String,
    duration: {
      value: Number,
      unit: {
        type: String,
        enum: ['months', 'years'],
        default: 'years'
      }
    },
    fees: {
      amount: Number,
      currency: {
        type: String,
        default: 'USD'
      },
      perYear: {
        type: Boolean,
        default: true
      }
    },
    intakeMonths: [{
      type: String,
      enum: ['January', 'February', 'March', 'April', 'May', 'June', 
             'July', 'August', 'September', 'October', 'November', 'December']
    }],
    applicationDeadline: String
  }],
  
  // Admission Requirements
  requirements: {
    minGPA: {
      type: Number,
      min: 0,
      max: 4.0
    },
    englishTest: {
      type: {
        type: String,
        enum: ['IELTS', 'TOEFL', 'PTE', 'Duolingo']
      },
      minScore: Number
    },
    entranceExam: {
      name: String,
      minScore: Number
    },
    workExperience: {
      required: Boolean,
      years: Number
    }
  },
  
  // Financial Information
  tuitionFees: {
    undergraduate: {
      min: Number,
      max: Number,
      currency: String
    },
    postgraduate: {
      min: Number,
      max: Number,
      currency: String
    }
  },
  
  livingCost: {
    amount: Number,
    currency: String,
    perMonth: Boolean
  },
  
  // Scholarships Available
  scholarships: [{
    name: String,
    amount: Number,
    eligibility: String,
    deadline: String
  }],
  
  // Campus Facilities
  facilities: [{
    type: String,
    enum: ['Library', 'Sports', 'Hostel', 'Labs', 'Medical', 'Cafeteria', 'Gym', 'WiFi']
  }],
  
  // Contact Information
  contactInfo: {
    email: {
      type: String,
      lowercase: true,
      trim: true
    },
    website: {
      type: String,
      trim: true
    },
    phone: String,
    address: String
  },
  
  // Additional Information
  description: {
    type: String,
    maxlength: 2000
  },
  
  logo: String,
  images: [String],
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  verified: {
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
  timestamps: true
});

// Indexes for faster search
universitySchema.index({ name: 'text', country: 'text' });
universitySchema.index({ country: 1, 'ranking.world': 1 });
universitySchema.index({ 'courses.name': 'text' });

// Update timestamp before save
universitySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.models.University || mongoose.model('University', universitySchema);