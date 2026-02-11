const express = require('express');
const router = express.Router();
const { createMovie, getAllMovies, updateMovie, deleteMovie } = require('../controllers/movieController');
const verifyToken = require('../middlewares/authMiddleware');
const isAdmin = require('../middlewares/roleMiddleware');

// Ver películas: Público
router.get('/', getAllMovies);


// Crear, Editar y Borrar: Solo Admin (necesita token + rol admin)
router.post('/', [verifyToken, isAdmin], createMovie);
router.put('/:id', [verifyToken, isAdmin], updateMovie);
router.delete('/:id', [verifyToken, isAdmin], deleteMovie);

module.exports = router;