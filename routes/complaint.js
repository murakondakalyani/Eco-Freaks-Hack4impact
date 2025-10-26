const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');

// Submit complaint
router.post('/submit', async (req, res) => {
  try {
    const { userId, sdg, title, description, lat, lng } = req.body;
    const complaint = new Complaint({ userId, sdg, title, description, lat, lng });
    await complaint.save();
    res.status(201).json({ message: 'Complaint submitted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get all complaints
router.get('/all', async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
