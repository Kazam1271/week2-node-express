// Week 2 Assignment: Build & Deploy Your API
// BeTechFied - Express API

require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---

// JSON body parsing
app.use(express.json());

// Bonus: custom middleware to log every request
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next();
});

// Serve static files (index.html at /) from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// --- Routes ---

// GET / -> serves the static HTML page (public/index.html).
// If the static file is missing for any reason, fall back to text.
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'), (err) => {
    if (err) {
      res.type('text').send('My Week 2 API!');
    }
  });
});

// POST /user -> accepts { name, email }, responds "Hello, [name]!"
app.post('/user', (req, res) => {
  const { name, email } = req.body || {};

  // Error handling: 400 for missing data
  if (!name || !email) {
    return res.status(400).json({
      error: 'Missing data. Both "name" and "email" are required.',
    });
  }

  res.status(200).json({ message: `Hello, ${name}!` });
});

// GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.status(200).json({ message: `User ${id} profile` });
});

// --- Fallback 404 handler ---
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// --- Error-handling middleware (e.g. malformed JSON) ---
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(400).json({ error: 'Bad request' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
