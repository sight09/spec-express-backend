const express = require('express');
const userRoutes = require('./routes/users.routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();
const port = 3000;

app.use(express.json()); // Parse JSON bodies

// Routes
app.use('/users', userRoutes);

// Centralized error handling
app.use(errorMiddleware);

// 404 handler (for unknown routes)
app.use((req, res, next) => {
  res.status(404).json({ message: 'Not Found' });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});