const express = require('express');
const router = express.Router();

const { deleteExpense } = require('../controllers/expenseController');
const { protect } = require('../middleware/authMiddleware');

router.route('/:id').delete(protect, deleteExpense);

module.exports = router;
