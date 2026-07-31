// config/config.js
// Loads and exposes environment configuration for the whole application.

require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  secretKey: process.env.SECRET_KEY || 'default-secret-key',
  nodeEnv: process.env.NODE_ENV || 'development'
};
