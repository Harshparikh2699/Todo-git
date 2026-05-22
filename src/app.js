// app.js
const express = require('express');
const authRoutes = require('./routes/authRoutes');
const todoRoutes = require('./routes/todoRoutes');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();

app.use(express.json());
app.use(rateLimiter);

app.use('/auth', authRoutes);
app.use('/todos', todoRoutes);

module.exports = app;