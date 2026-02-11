const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const authRoutes = require('../routes/authRoutes');
const movieRoutes = require('../routes/movieRoutes');
const showtimeRoutes = require('../routes/showtimeRoutes');
const seatRoutes = require('../routes/seatRoutes');
const bookingRoutes = require('../routes/bookingRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/showtimes', showtimeRoutes);
app.use('/api/seats', seatRoutes);
app.use('/api/booking', bookingRoutes);

module.exports = app;