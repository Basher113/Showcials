const express = require('express');
const cors = require('cors');
require('dotenv').config({ path: '.env.dev' })

// Import routes

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes

module.exports = app;
