const db = require('../config/db');

const createShowtime = async (req, res) => {
    const { movie_id, theater_name, start_at, price } = req.body;
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // 1. Insertar la función
        const [result] = await connection.query(
            'INSERT INTO showtimes (movie_id, theater_name, start_at, price) VALUES (?, ?, ?, ?)',
            [movie_id, theater_name, start_at, price]
        );
        const showtimeId = result.insertId;

        // 2. Generar asientos automáticamente (4 filas de 10)
        const rows = ['A', 'B', 'C', 'D'];
        const seatsData = [];
        
        for (let row of rows) {
            for (let i = 1; i <= 10; i++) {
                seatsData.push([showtimeId, `${row}${i}`]);
            }
        }

        // Inserción masiva de asientos
        await connection.query(
            'INSERT INTO seats (showtime_id, seat_label) VALUES ?',
            [seatsData]
        );

        await connection.commit();
        res.status(201).json({ message: 'Función y asientos creados con éxito', showtimeId });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ message: 'Error al crear función', error: error.message });
    } finally {
        connection.release();
    }
};

const getShowtimesByMovie = async (req, res) => {
    const { movieId } = req.params;
    try {
        const [showtimes] = await db.query(
            'SELECT * FROM showtimes WHERE movie_id = ? ORDER BY start_at ASC',
            [movieId]
        );
        res.json(showtimes);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener funciones', error });
    }
};

// NUEVA FUNCIÓN: Obtener detalles de una función específica (necesaria para el precio)
const getShowtimeById = async (req, res) => {
    const { id } = req.params;
    try {
        const [showtime] = await db.query(
            'SELECT * FROM showtimes WHERE id = ?',
            [id]
        );

        if (showtime.length === 0) {
            return res.status(404).json({ message: 'Función no encontrada' });
        }

        res.json(showtime[0]);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener detalles de la función', error: error.message });
    }
};

module.exports = { 
    createShowtime, 
    getShowtimesByMovie, 
    getShowtimeById // No olvides exportarla
};