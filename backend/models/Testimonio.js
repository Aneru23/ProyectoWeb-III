import db from '../config/db.js'

export const obtenerTestimonio = async () => {
    const [resultado] = await db.query ('SELECT * FROM paquetes');
    return resultado;
}

export const añadirTestimonio = async () => {
    const { ID, NOMBRE, DESCRIPCION, PRECIO, ESTADO} = paquetes;
    const [ resultado ] = await db.query (
        'INSERT INTO paquetes (ID, NOMBRE, DESCRIPCION, PRECIO, ESTADO) VALUES (?, ?, ?, ?, ?) ',
        [ ID, NOMBRE, DESCRIPCION, PRECIO, ESTADO ]
    );
    return { id: resultado.insertId, ...paquete };
};
