const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  googleId: String,
  name: String,
  email: {
    type: String,
    unique: true,
    required: true
  },
  avatar: String,
  preferences: {
    travelStyle: String,   // solo, couple, family, group
    interests: [String],   // adventure, food, history, etc.
    energyLevel: String    // relaxed, balanced, packed
  },
  tripsCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', UserSchema);
