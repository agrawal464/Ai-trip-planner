const Trip = require('../models/Trip');

const createTrip = async (req, res) => {
  try {
    const trip = new Trip({
      ...req.body,
      userId: req.user.id
    });
    await trip.save();
    res.status(201).json(trip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    
    // Check if user is owner or group member
    if (trip.userId.toString() !== req.user.id && 
        !trip.groupMembers.some(m => m.userId.toString() === req.user.id) &&
        !trip.isPublic) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    res.json(trip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ message: 'Trip not found' });

    if (trip.userId.toString() !== req.user.id && 
        !trip.groupMembers.some(m => m.userId.toString() === req.user.id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Save existing itinerary to versions
    trip.versions.push({
      savedAt: new Date(),
      itinerary: trip.itinerary
    });
    if (trip.versions.length > 10) {
      trip.versions.shift(); // keep max 10
    }

    Object.assign(trip, req.body);
    await trip.save();
    res.json(trip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ message: 'Trip not found' });

    if (trip.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await trip.deleteOne();
    res.json({ message: 'Trip deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getSharedTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({ shareToken: req.params.token });
    if (!trip || !trip.isPublic) return res.status(404).json({ message: 'Trip not found or not public' });
    
    res.json(trip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const shareTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ message: 'Trip not found' });

    if (trip.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { v4: uuidv4 } = require('uuid');
    trip.shareToken = trip.shareToken || uuidv4();
    trip.isPublic = true;
    await trip.save();

    res.json({ shareToken: trip.shareToken });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const inviteMember = async (req, res) => {
  // Logic for adding a member
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ message: 'Trip not found' });

    if (trip.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { email, role } = req.body;
    trip.groupMembers.push({ email, role: role || 'Member' });
    await trip.save();

    res.json(trip.groupMembers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createTrip,
  getTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  getSharedTrip,
  shareTrip,
  inviteMember
};
