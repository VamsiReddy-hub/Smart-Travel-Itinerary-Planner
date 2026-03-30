const Itinerary = require('../models/Itinerary');
const Trip = require('../models/Trip');

// @desc    Get trip itineraries
// @route   GET /api/trips/:tripId/itinerary
// @access  Private
const getItineraries = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripId);
    if (!trip || trip.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized or trip not found' });
    }

    const itineraries = await Itinerary.find({ trip: req.params.tripId }).sort({ dayNumber: 1 });
    res.status(200).json(itineraries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create/Add to itinerary
// @route   POST /api/trips/:tripId/itinerary
// @access  Private
const createItinerary = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripId);
    if (!trip || trip.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized or trip not found' });
    }

    const { dayNumber, date, activities } = req.body;
    
    // Check if itinerary for this day exists
    let itinerary = await Itinerary.findOne({ trip: req.params.tripId, dayNumber });

    if (itinerary) {
        // Append activities
        itinerary.activities.push(...(activities || []));
        await itinerary.save();
    } else {
        // Create new
        itinerary = await Itinerary.create({
            trip: req.params.tripId,
            dayNumber,
            date,
            activities: activities || []
        });
    }

    res.status(201).json(itinerary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update itinerary day (e.g. rearrange activities)
// @route   PUT /api/trips/:tripId/itinerary/:dayId
// @access  Private
const updateItinerary = async (req, res) => {
  try {
    const itinerary = await Itinerary.findById(req.params.dayId);
    
    // Authorization check
    const trip = await Trip.findById(req.params.tripId);
    if (!trip || trip.user.toString() !== req.user.id || itinerary.trip.toString() !== req.params.tripId) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedItinerary = await Itinerary.findByIdAndUpdate(req.params.dayId, req.body, { new: true });
    
    res.status(200).json(updatedItinerary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  getItineraries,
  createItinerary,
  updateItinerary
};
