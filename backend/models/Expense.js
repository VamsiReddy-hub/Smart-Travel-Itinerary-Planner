const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  trip: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Trip',
  },
  category: {
    type: String,
    enum: ['Food', 'Travel', 'Stay', 'Activities', 'Misc'],
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'USD',
  },
  date: {
    type: Date,
    required: true,
  },
  notes: {
    type: String,
  }
}, { timestamps: true });

module.exports = mongoose.model('Expense', expenseSchema);
