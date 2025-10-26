const express = require('express');
const router = express.Router();
const Solution = require('../models/Solution');

// Submit solution
router.post('/submit', async (req, res) => {
  try {
    const { userId, complaintId, solutionText } = req.body;
    const solution = new Solution({ userId, complaintId, solutionText });
    await solution.save();
    res.status(201).json({ message: 'Solution submitted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get all solutions for a complaint
router.get('/for/:complaintId', async (req, res) => {
  try {
    const solutions = await Solution.find({ complaintId: req.params.complaintId }).sort({ createdAt: -1 });
    res.json(solutions);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
