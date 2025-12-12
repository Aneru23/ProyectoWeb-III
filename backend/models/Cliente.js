import db from '../config/db.js';

export const obtenerClientes = async () => {
    const [resultado] = await db.query('SELECT * FROM clientes');
    return resultado;
};

export const obtenerClientesId = async (id) => {
    const [resultado] = await db.query('SELECT * FROM clientes WHERE ID_CLIENTE = ?', [id]);
    return resultado[0];
};

export const añadirCliente = async (cliente) => {
    const { NOMBRE, CORREO_ELECTRONICO, CONTRASEÑA, TELEFONO, CUIDAD, FECHA_REGISTRO, ROL, ESTADO } = cliente;
    const [resultado] = await db.query(
        'INSERT INTO clientes (NOMBRE, CORREO_ELECTRONICO, CONTRASEÑA, TELEFONO, CUIDAD, FECHA_REGISTRO, ROL, ESTADO) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [NOMBRE, CORREO_ELECTRONICO, CONTRASEÑA, TELEFONO, CUIDAD, FECHA_REGISTRO, ROL, ESTADO]
    );
    return { id: resultado.insertId, ...cliente };
};


export const actualizarCliente = async (id, cliente) => {
    const { NOMBRE, CORREO_ELECTRONICO, CONTRASEÑA, TELEFONO, CUIDAD, FECHA_REGISTRO, ROL, ESTADO } = cliente;
    await db.query(
        'UPDATE clientes SET NOMBRE = ?, CORREO_ELECTRONICO = ?, CONTRASEÑA = ?, TELEFONO = ?, CUIDAD = ?, FECHA_REGISTRO = ?, ROL = ?, ESTADO = ? WHERE ID_CLIENTE = ?',
        [NOMBRE, CORREO_ELECTRONICO, CONTRASEÑA, TELEFONO, CUIDAD, FECHA_REGISTRO, ROL, ESTADO, id]
    );
    return { id, ...cliente };
};

export const eliminarCliente = async (id) => {
    await db.query('DELETE FROM clientes WHERE ID_CLIENTE = ?', [id]);
    return { mensaje: 'Cliente eliminado correctamente' };
};
