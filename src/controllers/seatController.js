const db = require('../config/db');

const getSeatsByShowtime = async (req, res) => {
    const { showtimeId } = req.params;

    try {
        // Consultamos todos los asientos de una función específica
        const [seats] = await db.query(
            'SELECT id, seat_label, status FROM seats WHERE showtime_id = ? ORDER BY seat_label ASC',
            [showtimeId]
        );

        if (seats.length === 0) {
            return res.status(404).json({ message: 'No se encontraron asientos para esta función' });
        }

        res.json(seats);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener asientos', error: error.message });
    }
};

module.exports = { getSeatsByShowtime };