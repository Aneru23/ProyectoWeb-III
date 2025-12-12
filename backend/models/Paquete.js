import db from '../config/db.js';

export const obternerPaquete = async () => {
    const [resultado] = await db.query('SELECT * FROM paquetes');
    return resultado;
};

export const obternerPaqueteId = async (id) => {
    const [resultado] = await db.query('SELECT * FROM personal WHERE ID_PAQUETE = ?', [id]);
    return resultado[0];
};

export const añadirPaquete = async (paquete) => {
    const { ID, NOMBRE, DESCRIPCION, PRECIO, ESTADO } = paquete;
    const [resultado] = await db.query(
        ' INSERT INTO paquetes ( ID, NOMBRE, DESCRIPCION, PRECIO, ESTADO ) VALUES (?, ?, ?, ?, ?) ',
        [ ID, NOMBRE, DESCRIPCION, PRECIO, ESTADO ]
    );
    return { id: resultado.insertId, ...paquete };
};


export const actualizarPaquete = async (id, paquete) => {
    const { ID, NOMBRE, DESCRIPCION, PRECIO, ESTADO } = paquete;
    await db.query(
        ' INSERT INTO paquetes ( ID = ?, NOMBRE = ?, DESCRIPCION = ?, PRECIO = ?, ESTADO = ?)', 
        [ ID, NOMBRE, DESCRIPCION, PRECIO, ESTADO ]
    );
    return { id, ...equipo };
};

export const eliminarPaquete = async (id) => {
    await db.query('DELETE FROM equipo WHERE ID_PAQUETE = ?', [id]);
    return { mensaje: 'Paquete eliminado correctamente' };
};
