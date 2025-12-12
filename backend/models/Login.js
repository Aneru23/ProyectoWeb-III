import db from '../config/db.js';
import bcrypt from 'bcryptjs';

// Crear usuario con contraseña encriptada
export const crearUsuario = async (nombre, correoElectronico, contrasena) => {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(contrasena, salt);

    const [resultado] = await db.query(
        `INSERT INTO clientes (NOMBRE, CORREO_ELECTRONICO, CONTRASEÑA) VALUES (?, ?, ?)`,
        [nombre, correoElectronico, passwordHash]
    );

    return {
        id: resultado.insertId,
        nombre,
        correoElectronico
    };
};

// Obtener usuario por email
export const obtenerPorEmail = async (correoElectronico) => {
    const [usuarios] = await db.query(
        `SELECT * FROM clientes WHERE CORREO_ELECTRONICO = ?`,
        [correoElectronico]
    );
    return usuarios[0] || null;
};

// Verificar contraseña
export const verificarPassword = async (contrasena, passwordHash) => {
    return await bcrypt.compare(contrasena, passwordHash);
};
