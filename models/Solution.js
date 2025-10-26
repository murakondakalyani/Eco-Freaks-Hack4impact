const mongoose = require('mongoose');

const solutionSchema = new mongoose.Schema({
  complaintId: { type: mongoose.Schema.Types.ObjectId, ref: 'Complaint' },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  solutionText: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Solution', solutionSchema);
