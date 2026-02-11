const express = require('express');
const router = express.Router();
const { getSeatsByShowtime } = require('../controllers/seatController');

// Obtener mapa de asientos de una función
router.get('/showtime/:showtimeId', getSeatsByShowtime);

module.exports = router;