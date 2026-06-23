const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

    if (!token) {
        return res.status(401).json({ success: false, message: 'Token requerido' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ success: false, message: 'Token inválido' });
    }
};

const verifyAdmin = (req, res, next) => {
    if (req.user?.rol !== 'ADMIN') {
        return res.status(403).json({ success: false, message: 'Acceso solo para administradores' });
    }
    next();
};

module.exports = { verifyToken, verifyAdmin };