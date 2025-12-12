import { obternerPaquete, obternerPaqueteId, añadirPaquete, actualizarPaquete, eliminarPaquete } from '../models/Paquete.js';

export const mostrarPaquete = async (req, res) => {
    try {
        const resultado = await obternerPaquete();
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los paquetes' });
    }
};

export const mostrarPaqueteId = async (req, res) => {
    try {
        const resultado = await obternerPaqueteId(req.params.id);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el paquete por ID' });
    }
};

export const añadirNuevoPaquete = async (req, res) => {
    try {
        await añadirPaquete(req.body);
        res.status(201).json({ mensaje: 'Se insertó paquete correctamente' });
    } catch (error) {
        console.error('ERROR SQL:', error); 
        res.status(500).json({ mensaje: 'Error al insertar paquete' });
    }
};

export const modificarPaquete = async (req, res) => {
    try {
        const resultado = await actualizarPaquete(req.params.id, req.body);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el paquete' });
    }
};

export const borrarPaquete = async (req, res) => {
    try {
        const resultado = await eliminarPaquete(req.params.id);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el paquete' });
    }
};
