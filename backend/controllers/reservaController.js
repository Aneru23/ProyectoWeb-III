import { obtenerReserva, obtenerReservaId, añadirReserva, actualizarReserva, eliminarReserva } from '../models/Reserva.js';

export const mostrarReserva = async (req, res) => {
    try {
        const resultado = await obtenerReserva();
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al reserva los servicio' });
    }
};

export const mostrarReservaId = async (req, res) => {
    try {
        const resultado = await obtenerReservaId(req.params.id);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el la reserva por ID' });
    }
};

export const añadirNuevaReserva = async (req, res) => {
    try {
        await añadirReserva(req.body);
        res.status(201).json({ mensaje: 'Se agrego un nuevo reserva' });
    } catch (error) {
        console.error('ERROR SQL:', error);
        res.status(500).json({ mensaje: 'Error al añadir un nuevo reserva' });
    }
};


export const modificarReserva = async (req, res) => {
    try {
        const resultado = await actualizarReserva(req.params.id, req.body);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el reserva' });
    }
};

export const borrarReserva = async (req, res) => {
    try {
        const resultado = await eliminarReserva(req.params.id);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el servicio' });
    }
};
