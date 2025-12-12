import { 
    obtenerPersonal, 
    obtenerPersonalId, 
    insertarPersonal, 
    actualizarPersonal, 
    eliminarPersonal 
} from '../models/Personal.js';

// Mostrar todos
export const mostrarPersonal = async (req, res) => {
    try {
        const resultado = await obtenerPersonal();
        res.status(200).json(resultado);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener el personal' });
    }
};

// Mostrar por ID
export const mostrarPersonalId = async (req, res) => {
    try {
        const resultado = await obtenerPersonalId(req.params.id);
        res.status(200).json(resultado);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener personal por ID' });
    }
};

// Añadir nuevo
export const añadirPersonal = async (req, res) => {
    try {
        const nuevo = await insertarPersonal(req.body);
        res.status(201).json({ mensaje: 'Personal insertado correctamente', nuevo });
    } catch (error) {
        console.error('ERROR SQL:', error);
        res.status(500).json({ mensaje: 'Error al insertar personal' });
    }
};

// Modificar
export const modificarPersonal = async (req, res) => {
    try {
        const actualizado = await actualizarPersonal(req.params.id, req.body);
        res.json(actualizado);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar personal' });
    }
};

// Eliminar
export const borrarPersonal = async (req, res) => {
    try {
        const resultado = await eliminarPersonal(req.params.id);
        res.json(resultado);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al eliminar personal' });
    }
};
