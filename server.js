const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path'); // <-- Needed for serving static files
require('dotenv').config();

const authRoutes = require('./routes/auth');
const complaintRoutes = require('./routes/complaint');
const solutionRoutes = require('./routes/solution');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/complaint', complaintRoutes);
app.use('/api/solution', solutionRoutes);

// Serve frontend
app.use(express.static(path.join(__dirname, '../public')));

// Routes for HTML pages
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/login.html'));
});

app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/signup.html'));
});

app.get('/explore', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/explore.html'));
});

app.get('/complaint', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/complaint.html'));
});

app.get('/solution', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/solution.html'));
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
