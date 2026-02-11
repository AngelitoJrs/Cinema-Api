const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // 1. Obtener el token del encabezado (Header)
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1]; // El formato es "Bearer TOKEN"

    if (!token) {
        return res.status(401).json({ message: 'Acceso denegado. No se proporcionó un token.' });
    }

    try {
        // 2. Verificar el token usando la clave secreta
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 3. Inyectar los datos del usuario en la petición (req)
        req.user = decoded; 
        
        // 4. Continuar al siguiente paso (el controlador)
        next();
    } catch (error) {
        res.status(403).json({ message: 'Token no válido o expirado.' });
    }
};

module.exports = verifyToken;