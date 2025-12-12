import db from '../config/db.js';

// Obtener todo el personal
export const obtenerPersonal = async () => {
    const [resultado] = await db.query('SELECT * FROM personal');
    return resultado;
};

// Obtener personal por ID
export const obtenerPersonalId = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM personal WHERE ID_PERSONAL = ?',
        [id]
    );
    return resultado[0];
};

// Insertar nuevo personal
export const insertarPersonal = async (personal) => {
    const { NOMBRE, ROL, TELEFONO } = personal;

    const [resultado] = await db.query(
        'INSERT INTO personal (NOMBRE, ROL, TELEFONO) VALUES (?, ?, ?)',
        [NOMBRE, ROL, TELEFONO]
    );

    return { ID_PERSONAL: resultado.insertId, ...personal };
};

// Actualizar personal
export const actualizarPersonal = async (id, personal) => {
    const { NOMBRE, ROL, TELEFONO } = personal;

    await db.query(
        'UPDATE personal SET NOMBRE = ?, ROL = ?, TELEFONO = ? WHERE ID_PERSONAL = ?',
        [NOMBRE, ROL, TELEFONO, id]
    );

    return { id, ...personal };
};

// Eliminar personal
export const eliminarPersonal = async (id) => {
    await db.query('DELETE FROM personal WHERE ID_PERSONAL = ?', [id]);
    return { mensaje: 'Personal eliminado correctamente' };
};
