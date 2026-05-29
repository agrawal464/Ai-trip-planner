const mongoose = require('mongoose');

const TripSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: String,
  destination: String,
  startDate: Date,
  endDate: Date,
  numberOfDays: Number,
  budget: {
    total: Number,
    currency: { type: String, default: 'INR' },
    breakdown: {
      hotel: Number,
      food: Number,
      transport: Number,
      activities: Number
    }
  },
  preferences: {
    style: String,
    interests: [String],
    mood: String,          // relax, adventure, romantic, cultural
    energyLevel: String
  },
  itinerary: [{
    day: Number,
    date: Date,
    activities: [{
      time: String,
      name: String,
      category: String,
      description: String,
      estimatedCost: Number,
      lat: Number,
      lng: Number,
      duration: String,
      tips: String
    }]
  }],
  weather: [Object],
  shareToken: {
    type: String,
    unique: true,
    sparse: true
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  groupMembers: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    email: String,
    role: String,
    votes: Object
  }],
  versions: [{
    savedAt: { type: Date, default: Date.now },
    itinerary: Array
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Trip', TripSchema);
