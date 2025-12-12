import db from '../config/db.js';

export const obtenerReserva = async () => {
    const [resultado] = await db.query('SELECT * FROM reversas');
    return resultado;
};

export const obtenerReservaId = async (id) => {
    const [resultado] = await db.query('SELECT * FROM reversa WHERE ID_REVERSA = ?', [id]);
    return resultado[0];
};

export const añadirReserva = async (reversas) => {
    const { ID_CLIENTE, ID_SERVICIO, ID_PAQUETE, FECHA_EVENTO, LUGAR, ESTADO} = reversas;
    const [resultado] = await db.query(
        'INSERT INTO reservas ( ID_CLIENTE, ID_SERVICIO, ID_PAQUETE, FECHA_EVENTO, LUGAR, ESTADO ) VALUES(?, ?, ?, ?, ?, ?, ) ',
        [ ID_CLIENTE, ID_SERVICIO, ID_PAQUETE, FECHA_EVENTO, LUGAR, ESTADO]
    );
    return { id: resultado.insertId, ...reversas };
};


export const actualizarReserva = async (id, reservas) => {
    const { ID_CLIENTE,ID_SERVICIO, ID_PAQUETE, FECHA_EVENTO, LUGAR, ESTADO } = reservas;
    await db.query(
        'UPDATE servivios SET ID_CLIENTE = ?, ID_SERVICIO = ?, ID_PAQUETE = ?, FECHA_EVENTO, LUGAR = ?, ESTADO = ?, ',
        [ID_CLIENTE, ID_SERVICIO, ID_PAQUETE, FECHA_EVENTO, LUGAR, ESTADO]
    );
    return { id, ...reservas };
};

export const eliminarReserva = async (id) => {
    await db.query('DELETE FROM equipo WHERE ID_RESERVA = ?', [id]);
    return { mensaje: 'La Reserva se elimino correctamente' };
};
