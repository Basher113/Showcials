const express = require('express');
const cors = require('cors');

const {withUser, clerkMiddleware} = require("./middlewares/auth.middleware");

// Load appropriate env file based on NODE_ENV
const envFile = process.env.NODE_ENV === 'test' 
  ? '.env.test' 
  : process.env.NODE_ENV === 'production' 
  ? '.env' 
  : '.env.dev';
console.log(envFile);
require('dotenv').config({ path: envFile });


// Import routes
const reviewRoutes = require('./routes/review.route');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// AUTH/CLERK
app.use(clerkMiddleware());
app.use(withUser);


// Routes
app.get('/healthcheck', async (req, res) => {
    res.status(200).send({'message':'OK'});
});

app.get('/api', async (req, res) => {
    res.status(200).send({'message':'TEST'});
});
app.use('/api/reviews', reviewRoutes);

module.exports = app;
