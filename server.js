require('dotenv').config(); // Load .env first
const express = require('express');
const { sequelize } = require('./config/db'); // Make sure this exports sequelize instance

const app = express();
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));       // routes/auth/index.js
app.use('/api/patients', require('./routes/patients'));
app.use('/api/doctors', require('./routes/doctors'));
app.use('/api/mappings', require('./routes/mappings'));

const PORT = process.env.PORT || 5000;

// Test DB connection and sync models
(async () => {
  try {
    await sequelize.authenticate(); // Test DB connection
    console.log('Database connected successfully!');

    await sequelize.sync({ force: false }); // Sync models
    console.log('All models were synchronized successfully.');

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Unable to connect to the database:', err);
  }
})();
