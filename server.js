require('dotenv').config();
const app = require('./src/services/app'); // Importamos la configuración
const cron = require('node-cron');
const db = require('./src/config/db');

// Cron Job para liberar asientos
cron.schedule('* * * * *', async () => {
    try {
        const [result] = await db.query(
            'UPDATE seats SET status = "available", user_id = NULL, locked_at = NULL WHERE status = "locked" AND locked_at < NOW()'
        );
        if(result.affectedRows > 0) console.log(`Liberados ${result.affectedRows} asientos expirados.`);
    } catch (error) {
        console.error('Error en Cron Job:', error);
    }
});

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});