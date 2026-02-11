const db = require('../config/db');

// Crear una película
const createMovie = async (req, res) => {
    const { title, description, duration_min, image_url } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO movies (title, description, duration_min, image_url) VALUES (?, ?, ?, ?)',
            [title, description, duration_min, image_url]
        );
        res.status(201).json({ id: result.insertId, title, message: 'Película añadida' });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear película', error });
    }
};

// Obtener todas las películas (público)
const getAllMovies = async (req, res) => {
    try {
        const [movies] = await db.query('SELECT id, title, description, image_url, duration_min FROM movies');
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener películas', error });
    }
};

// Actualizar película
const updateMovie = async (req, res) => {
    const { id } = req.params;
    const { title, description, duration_min, image_url } = req.body;
    try {
        await db.query(
            'UPDATE movies SET title=?, description=?, duration_min=?, image_url=? WHERE id=?',
            [title, description, duration_min, image_url, id]
        );
        res.json({ message: 'Película actualizada correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar', error });
    }
};

// Eliminar película
const deleteMovie = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM movies WHERE id = ?', [id]);
        res.json({ message: 'Película eliminada' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar', error });
    }
};

module.exports = { createMovie, getAllMovies, updateMovie, deleteMovie };