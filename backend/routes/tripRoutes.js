const express = require('express');
const router = express.Router();
const {
  getTrips,
  getTrip,
  createTrip,
  updateTrip,
  deleteTrip,
} = require('../controllers/tripController');

const {
  getItineraries,
  createItinerary,
  updateItinerary
} = require('../controllers/itineraryController');

const {
  getExpenses,
  addExpense
} = require('../controllers/expenseController');

const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getTrips)
  .post(protect, createTrip);

router.route('/:id')
  .get(protect, getTrip)
  .put(protect, updateTrip)
  .delete(protect, deleteTrip);

// Nested routes for itineraries
router.route('/:tripId/itinerary')
  .get(protect, getItineraries)
  .post(protect, createItinerary);

router.route('/:tripId/itinerary/:dayId')
  .put(protect, updateItinerary);

// Nested routes for expenses
router.route('/:tripId/expenses')
  .get(protect, getExpenses)
  .post(protect, addExpense);

module.exports = router;
