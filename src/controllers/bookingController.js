const db = require('../config/db');

const lockSeat = async (req, res) => {
    const { seatId } = req.body;
    const userId = req.user.id;

    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        // 1. LIMPIEZA DE EXPIRADOS (Global)
        // Liberamos cualquier asiento cuyo tiempo de bloqueo haya pasado.
        await connection.query(
            'UPDATE seats SET status = "available", user_id = NULL, locked_at = NULL WHERE status = "locked" AND locked_at < NOW()'
        );

        // 2. VALIDACIÓN DE USUARIO (Individual)
        // Verificamos si ESTE usuario específico ya tiene un asiento bloqueado.
        // Esto evita que un usuario bloquee toda la sala, pero NO afecta a otros usuarios.
        const [myExistingLock] = await connection.query(
            'SELECT id FROM seats WHERE user_id = ? AND status = "locked"',
            [userId]
        );

        if (myExistingLock.length > 0) {
            await connection.rollback();
            return res.status(400).json({ 
                message: 'Ya tienes un asiento en proceso de compra. Finaliza tu reserva o espera a que expire.' 
            });
        }

        // 3. VALIDACIÓN DE DISPONIBILIDAD DEL ASIENTO (Concurrencia)
        // Usamos FOR UPDATE para bloquear la fila y evitar que dos personas escriban al mismo tiempo.
        const [seat] = await connection.query(
            'SELECT * FROM seats WHERE id = ? FOR UPDATE',
            [seatId]
        );

        if (!seat[0]) {
            await connection.rollback();
            return res.status(404).json({ message: 'El asiento no existe.' });
        }

        // Si el asiento ya está bloqueado por OTRA persona o ya se vendió
        if (seat[0].status !== 'available') {
            await connection.rollback();
            return res.status(400).json({ 
                message: 'Este asiento ya está siendo comprado por otra persona o ya no está disponible.' 
            });
        }

        // 4. DEFINIR EXPIRACIÓN (1 minuto)
        const expiresAt = new Date();
        expiresAt.setMinutes(expiresAt.getMinutes() + 1);

        // 5. EJECUTAR BLOQUEO PARA EL USUARIO ACTUAL
        await connection.query(
            'UPDATE seats SET status = "locked", user_id = ?, locked_at = ? WHERE id = ?',
            [userId, expiresAt, seatId]
        );

        await connection.commit();
        res.json({ message: 'Asiento bloqueado por 1 minuto', expiresAt });

    } catch (error) {
        if (connection) await connection.rollback();
        res.status(500).json({ message: 'Error al reservar', error: error.message });
    } finally {
        if (connection) connection.release();
    }
};

const confirmPayment = async (req, res) => {
    const { seatId } = req.body;
    const userId = req.user.id;

    try {
        // Solo permite vender si el asiento está bloqueado por el usuario que intenta pagar
        const [result] = await db.query(
            'UPDATE seats SET status = "sold" WHERE id = ? AND user_id = ? AND status = "locked"',
            [seatId, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(400).json({ message: 'No se pudo confirmar. El bloqueo expiró o el asiento no te pertenece.' });
        }

        res.json({ message: '¡Compra exitosa! Disfruta la película.' });
    } catch (error) {
        res.status(500).json({ message: 'Error al procesar pago', error: error.message });
    }
};

const getUserBookings = async (req, res) => {
    const userId = req.user.id;
    try {
        const [bookings] = await db.query(
            `SELECT m.title, s.seat_label, sh.theater_name, sh.start_at 
             FROM seats s 
             JOIN showtimes sh ON s.showtime_id = sh.id 
             JOIN movies m ON sh.movie_id = m.id 
             WHERE s.user_id = ? AND s.status = 'sold'`,
            [userId]
        );
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener historial', error: error.message });
    }
};

const unlockSeat = async (req, res) => {
    const seatId = req.body.seatId || req.query.seatId;
    const userId = req.user.id;

    if (!seatId) return res.status(400).json({ message: 'No se proporcionó ID del asiento.' });

    try {
        // Solo permite liberar si el asiento le pertenece al usuario actual
        const [result] = await db.query(
            'UPDATE seats SET status = "available", user_id = NULL, locked_at = NULL WHERE id = ? AND user_id = ? AND status = "locked"',
            [seatId, userId]
        );

        res.json({ success: true, message: 'Asiento liberado.' });
    } catch (error) {
        res.status(500).json({ message: 'Error al liberar', error: error.message });
    }
};

module.exports = { 
    lockSeat, 
    confirmPayment, 
    getUserBookings, 
    unlockSeat 
};