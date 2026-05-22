// server.js
require('dotenv').config();

const app = require('./app');
const connectDB = require('./utils/db');

const PORT = process.env.PORT || 5000;

// Connect Database
connectDB();

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});