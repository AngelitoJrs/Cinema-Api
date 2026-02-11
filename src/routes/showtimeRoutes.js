const express = require('express');
const router = express.Router();
// Importamos el controlador necesario para obtener una función por ID
const { createShowtime, getShowtimesByMovie, getShowtimeById } = require('../controllers/showtimeController');
const verifyToken = require('../middlewares/authMiddleware');
const isAdmin = require('../middlewares/roleMiddleware');

// Ver funciones de una película (Público)
router.get('/movie/:movieId', getShowtimesByMovie);

// OBTENER DETALLES DE UNA FUNCIÓN ESPECÍFICA (Precio, sala, etc.)
// Esta es la ruta que tu frontend busca como /api/showtimes/1
router.get('/:id', getShowtimeById);

// Crear función (Solo Admin)
router.post('/', [verifyToken, isAdmin], createShowtime);

module.exports = router;