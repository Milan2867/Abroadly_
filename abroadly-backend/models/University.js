const mongoose = require("mongoose");

/**
 * University Schema for Abroadly Platform
 */

const universitySchema = new mongoose.Schema({

  // Basic Information
  name: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },

  country: {
    type: String,
    required: true,
    trim: true
  },

  location: {
    city: String,
    state: String,
    zipCode: String
  },

  // Rankings
  ranking: {
    world: Number,
    national: Number,
    qs: Number,
    times: Number
  },

  // Programs / Courses
  courses: [
    {
      name: {
        type: String,
        required: true
      },

      degree: {
        type: String,
        enum: ["Bachelor", "Master", "PhD", "Diploma", "Certificate"]
      },

      department: String,

      duration: {
        value: Number,
        unit: {
          type: String,
          enum: ["months", "years"],
          default: "years"
        }
      },

      fees: {
        amount: Number,
        currency: {
          type: String,
          default: "USD"
        },
        perYear: {
          type: Boolean,
          default: true
        }
      },

      intakeMonths: [
        {
          type: String,
          enum: [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December"
          ]
        }
      ],

      applicationDeadline: String
    }
  ],

  // Admission Requirements
  requirements: {
    minGPA: Number,

    englishTest: {
      type: {
        type: String,
        enum: ["IELTS", "TOEFL", "PTE", "Duolingo"]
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

  // Tuition Fees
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

  // Living Cost
  livingCost: {
    amount: Number,
    currency: String,
    perMonth: Boolean
  },

  // Scholarships
  scholarships: [
    {
      name: String,
      amount: Number,
      eligibility: String,
      deadline: String
    }
  ],

  // Campus Facilities
  facilities: [
    {
      type: String,
      enum: [
        "Library",
        "Sports",
        "Hostel",
        "Labs",
        "Medical",
        "Cafeteria",
        "Gym",
        "WiFi"
      ]
    }
  ],

  // Contact
  contactInfo: {
    email: String,
    website: String,
    phone: String,
    address: String
  },

  // Description
  description: {
    type: String,
    maxlength: 2000
  },

  logo: String,

  images: [String],

  isActive: {
    type: Boolean,
    default: true
  },

  verified: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });


// Indexes (for faster searching)
universitySchema.index({ name: "text", country: "text" });
universitySchema.index({ country: 1 });
universitySchema.index({ "courses.name": "text" });


module.exports = mongoose.model("University", universitySchema);