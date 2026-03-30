const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  timeSlot: { type: String, enum: ['Morning', 'Afternoon', 'Evening', 'Night'], required: true },
  location: { type: String },
  mapCoordinates: {
    lat: { type: Number },
    lng: { type: Number }
  },
  notes: { type: String },
  order: { type: Number, default: 0 } // For drag and drop ordering
});

const itinerarySchema = new mongoose.Schema({
  trip: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Trip',
  },
  dayNumber: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  activities: [activitySchema]
}, { timestamps: true });

module.exports = mongoose.model('Itinerary', itinerarySchema);
