import db from '../config/db.js';

export const obternerEquipo = async () => {
    const [resultado] = await db.query('SELECT * FROM equipo');
    return resultado;
};

export const obternerEquipoId = async (id) => {
    const [resultado] = await db.query('SELECT * FROM personal WHERE ID_EQUIPO = ?', [id]);
    return resultado[0];
};

export const añadirEquipo = async (equipo) => {
    const { NOMBRE, TIPO, CANTIDAD, ESTADO} = equipo;
    const [resultado] = await db.query(
        'INSERT INTO equipo ( NOMBRE, TIPO, CANTIDAD, ESTADO) VALUES (?, ?, ?, ?)',
        [ NOMBRE, TIPO, CANTIDAD, ESTADO]
    );
    return { id: resultado.insertId, ...equipo };
};


export const actualizarEquipo = async (id, equipo) => {
    const { NOMBRE, TIPO, CANTIDAD, ESTADO } = equipo;
    await db.query(
        'UPDATE personal SET NOMBRE = ?, TIPO = ?, CANTIDAD = ?, ESTADO = ? WHERE ID_EQUIPO = ?',
        [NOMBRE, TIPO, CANTIDAD, ESTADO, id]
    );
    return { id, ...equipo };
};

export const eliminarEquipo = async (id) => {
    await db.query('DELETE FROM equipo WHERE ID_EQUIPO = ?', [id]);
    return { mensaje: 'Equipo eliminado correctamente' };
};
