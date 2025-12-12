import db from '../config/db.js';

export const obtenerServicio = async () => {
    const [resultado] = await db.query('SELECT * FROM clientes');
    return resultado;
};

export const obtenerServicioId = async (id) => {
    const [resultado] = await db.query('SELECT * FROM servicios WHERE ID_SERVICIO = ?', [id]);
    return resultado[0];
};

export const añadirServicio = async (servicio) => {
    const { NOMBRE, DESCRIPCION, FECHA_CREACION, ESTADO } = servicio;
    const [resultado] = await db.query(
        'INSERT INTO servicios (NOMBRE, DESCRIPCION, FECHA_CREACION, ESTADO) VALUES (?, ?, ?, ?)', 
        [NOMBRE, DESCRIPCION, FECHA_CREACION, ESTADO]

    );
    return { id: resultado.insertId, ...servicio };
};


export const actualizarServicio = async (id, servicio) => {
    const { NOMBRE, DESCRIPCION, FECHA_CREACION, ESTADO } = servicio;
    await db.query(
        'UPDATE servicios SET NOMBRE = ?, DESCRIPCION = ?, FECHA_CREACION = ?, ESTADO = ? WHERE ID_SERVICIO = ?',
        [NOMBRE, DESCRIPCION, FECHA_CREACION, ESTADO, id]
    );
    return { id, ...servicio };
};

export const eliminarServicio = async (id) => {
    await db.query('DELETE FROM servicios WHERE ID_SERVICIO = ?', [id]);
    return { mensaje: 'Servicio eliminado correctamente' };
};
