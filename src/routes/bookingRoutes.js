const express = require('express');
const router = express.Router();
const { 
    lockSeat, 
    confirmPayment, 
    getUserBookings, 
    unlockSeat 
} = require('../controllers/bookingController');
const verifyToken = require('../middlewares/authMiddleware');

// Rutas
router.post('/lock', verifyToken, lockSeat);
router.post('/confirm', verifyToken, confirmPayment);
router.get('/history', verifyToken, getUserBookings);
router.post('/unlock', verifyToken, unlockSeat);

module.exports = router;