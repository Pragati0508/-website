// backend/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');

dotenv.config(); // load .env first

const app = express(); // create app BEFORE using app.use

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes - require route files
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');

// Use routes (after app and middleware)
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Safeguard+ Backend is running 🚀');
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
