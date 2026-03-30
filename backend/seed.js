/**
 * Seed script — run with: node seed.js
 * Inserts a demo user + demo trips with itineraries and expenses.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Trip = require('./models/Trip');
const Itinerary = require('./models/Itinerary');
const Expense = require('./models/Expense');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/smart-travel-planner';

const seed = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Trip.deleteMany({}),
    Itinerary.deleteMany({}),
    Expense.deleteMany({})
  ]);
  console.log('Cleared database');

  // Create demo user (password: demo1234)
  const user = await User.create({
    name: 'Demo User',
    email: 'demo@example.com',
    password: 'demo1234'
  });
  console.log('Created user:', user.email);

  // Create Trip 1: Paris
  const paris = await Trip.create({
    user: user._id,
    title: 'Paris Summer Escape',
    destination: 'Paris, France',
    startDate: new Date('2026-07-10'),
    endDate: new Date('2026-07-17'),
    coverImage: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=800'
  });

  // Day 1 itinerary for Paris
  await Itinerary.create({
    trip: paris._id,
    dayNumber: 1,
    date: new Date('2026-07-10'),
    activities: [
      { title: 'Arrive at CDG Airport', timeSlot: 'Morning', location: 'Charles de Gaulle Airport', notes: 'Flight lands at 09:00' },
      { title: 'Check in to Hotel', timeSlot: 'Afternoon', location: '5 Rue de Rivoli, Paris' },
      { title: 'Seine River Evening Cruise', timeSlot: 'Evening', location: 'Port de la Bourdonnais', notes: 'Boat departs at 20:00' }
    ]
  });

  // Day 2 itinerary for Paris
  await Itinerary.create({
    trip: paris._id,
    dayNumber: 2,
    date: new Date('2026-07-11'),
    activities: [
      { title: 'Eiffel Tower Visit', timeSlot: 'Morning', location: 'Champ de Mars, Paris', notes: 'Book tickets online in advance' },
      { title: 'Lunch at Le Jules Verne', timeSlot: 'Afternoon', location: 'Eiffel Tower, 2nd Floor' },
      { title: 'Louvre Museum', timeSlot: 'Evening', location: 'Rue de Rivoli, Paris', notes: 'Wednesday evening — free entry' }
    ]
  });

  // Expenses for Paris
  const parisExpenses = [
    { category: 'Travel', amount: 55000, currency: 'INR', date: new Date('2026-07-10'), notes: 'Flight ticket' },
    { category: 'Stay', amount: 15000, currency: 'INR', date: new Date('2026-07-10'), notes: 'Hotel night 1' },
    { category: 'Food', amount: 4500, currency: 'INR', date: new Date('2026-07-10'), notes: 'Dinner at a bistro' },
    { category: 'Activities', amount: 2500, currency: 'INR', date: new Date('2026-07-11'), notes: 'Eiffel Tower tickets' },
    { category: 'Food', amount: 8500, currency: 'INR', date: new Date('2026-07-11'), notes: 'Lunch at Le Jules Verne' },
  ];
  await Expense.insertMany(parisExpenses.map(e => ({ ...e, trip: paris._id })));

  // Create Trip 2: Tokyo
  const tokyo = await Trip.create({
    user: user._id,
    title: 'Tokyo Adventure',
    destination: 'Tokyo, Japan',
    startDate: new Date('2026-09-01'),
    endDate: new Date('2026-09-10'),
    coverImage: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&q=80&w=800'
  });

  await Itinerary.create({
    trip: tokyo._id,
    dayNumber: 1,
    date: new Date('2026-09-01'),
    activities: [
      { title: 'Arrive at Narita Airport', timeSlot: 'Morning', location: 'Narita International Airport' },
      { title: 'Akihabara Electric Town', timeSlot: 'Afternoon', location: 'Akihabara, Chiyoda City', notes: 'Electronics & anime merchandise' },
      { title: 'Ramen dinner in Shinjuku', timeSlot: 'Evening', location: 'Shinjuku, Tokyo', notes: 'Ichiran Ramen — 24 hours' }
    ]
  });

  const tokyoExpenses = [
    { category: 'Travel', amount: 800, currency: 'USD', date: new Date('2026-09-01'), notes: 'Round-trip flights' },
    { category: 'Stay', amount: 120, currency: 'USD', date: new Date('2026-09-01'), notes: 'Capsule hotel Shinjuku' },
    { category: 'Food', amount: 20, currency: 'USD', date: new Date('2026-09-01'), notes: 'Ramen dinner' },
  ];
  await Expense.insertMany(tokyoExpenses.map(e => ({ ...e, trip: tokyo._id })));

  console.log('✅ Seed complete!');
  console.log('   Login: demo@example.com / demo1234');
  await mongoose.disconnect();
};

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
