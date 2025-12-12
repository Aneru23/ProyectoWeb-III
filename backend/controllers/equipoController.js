import { obternerEquipo, obternerEquipoId, añadirEquipo, actualizarEquipo, eliminarEquipo } from '../models/Equipo.js';

export const mostrarEquipo = async (req, res) => {
    try {
        const resultado = await obternerEquipo();
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los equipo' });
    }
};

export const mostrarEquipoId = async (req, res) => {
    try {
        const resultado = await obternerEquipoId(req.params.id);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el equipo por ID' });
    }
};

export const añadirNuevoEquipo = async (req, res) => {
    try {
        await añadirEquipo(req.body);
        res.status(201).json({ mensaje: 'Se insertó equipo correctamente' });
    } catch (error) {
        console.error('ERROR SQL:', error); // solo en consola para depuración
        res.status(500).json({ mensaje: 'Error al insertar equipo' });
    }
};


export const modificarEquipo = async (req, res) => {
    try {
        const resultado = await actualizarEquipo(req.params.id, req.body);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el equipo' });
    }
};

export const borrarEquipo = async (req, res) => {
    try {
        const resultado = await eliminarEquipo(req.params.id);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el equipo' });
    }
};
