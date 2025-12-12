import { obtenerServicio, obtenerServicioId, añadirServicio, actualizarServicio, eliminarServicio } from '../models/Servicio.js';

export const mostrarServicios = async (req, res) => {
    try {
        const resultado = await obtenerServicio();
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los Servicios' });
    }
};

export const mostrarServicioId = async (req, res) => {
    try {
        const resultado = await obtenerServicioId(req.params.id);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el Servicios por ID' });
    }
};

export const añadirNuevoServicio = async (req, res) => {
    try {
        await añadirServicio(req.body);
        res.status(201).json({ mensaje: 'Se insertó servicio correctamente' });
    } catch (error) {
        console.error('ERROR SQL:', error); 
        res.status(500).json({ mensaje: 'Error al servicio servicio' });
    }
};


export const modificarServicio = async (req, res) => {
    try {
        const resultado = await actualizarServicio(req.params.id, req.body);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el servicio' });
    }
};

export const borrarServicio = async (req, res) => {
    try {
        const resultado = await eliminarServicio(req.params.id);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el servicio' });
    }
};
