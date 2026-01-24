const mongoose = require('mongoose');

/**
 * Application Schema for Abroadly Platform
 * Tracks student applications to universities
 */
const applicationSchema = new mongoose.Schema({
  // Student Reference
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Student reference is required']
  },
  
  // University Reference
  university: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'University',
    required: [true, 'University reference is required']
  },
  
  // Course/Program Details
  course: {
    type: String,
    required: [true, 'Course name is required'],
    trim: true
  },
  
  degree: {
    type: String,
    enum: ['Bachelor', 'Master', 'PhD', 'Diploma', 'Certificate'],
    required: true
  },
  
  intakeSeason: {
    type: String,
    required: true
  },
  
  intakeYear: {
    type: Number,
    required: true
  },
  
  // Application Status
  status: {
    type: String,
    enum: [
      'draft',
      'submitted',
      'under_review',
      'approved',
      'rejected',
      'waitlisted',
      'visa_process',
      'enrolled'
    ],
    default: 'draft'
  },
  
  // Documents Uploaded
  documents: [{
    name: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: [
        'Transcript',
        'Degree Certificate',
        'Resume/CV',
        'Statement of Purpose',
        'Recommendation Letter',
        'Passport',
        'English Test Score',
        'Financial Documents',
        'Other'
      ],
      required: true
    },
    url: {
      type: String,
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Important Dates
  submittedAt: {
    type: Date
  },
  
  deadline: {
    type: Date
  },
  
  decisionDate: {
    type: Date
  },
  
  // Notes and Comments
  notes: [{
    text: String,
    addedBy: {
      type: String,
      enum: ['student', 'admin', 'university']
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Application Fee
  applicationFee: {
    amount: Number,
    currency: String,
    paid: {
      type: Boolean,
      default: false
    },
    paidAt: Date
  },
  
  // Status History (Track all status changes)
  statusHistory: [{
    status: String,
    changedAt: {
      type: Date,
      default: Date.now
    },
    changedBy: {
      type: String,
      enum: ['student', 'admin', 'university']
    },
    note: String
  }],

  // Generic metadata
  meta: {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }

}, {
  timestamps: true
});

module.exports = mongoose.models.Application || mongoose.model('Application', applicationSchema);