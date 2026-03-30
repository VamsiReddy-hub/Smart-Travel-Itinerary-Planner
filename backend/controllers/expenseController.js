const Expense = require('../models/Expense');
const Trip = require('../models/Trip');

// @desc    Get trip expenses
// @route   GET /api/trips/:tripId/expenses
// @access  Private
const getExpenses = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripId);
    if (!trip || trip.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized or trip not found' });
    }

    const expenses = await Expense.find({ trip: req.params.tripId }).sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add expense
// @route   POST /api/trips/:tripId/expenses
// @access  Private
const addExpense = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripId);
    if (!trip || trip.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized or trip not found' });
    }

    const { category, amount, currency, date, notes } = req.body;

    const expense = await Expense.create({
      trip: req.params.tripId,
      category,
      amount,
      currency,
      date,
      notes
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete expense
// @route   DELETE /api/expenses/:id
// @access  Private
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });

    const trip = await Trip.findById(expense.trip);
    if (!trip || trip.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await expense.deleteOne();
    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getExpenses,
  addExpense,
  deleteExpense
};
