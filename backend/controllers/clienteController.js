import { obtenerClientes, obtenerClientesId, añadirCliente, actualizarCliente, eliminarCliente } from '../models/Cliente.js';
import bcrypt from 'bcryptjs'

export const mostrarClientes = async (req, res) => {
    try {
        const resultado = await obtenerClientes();
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los clientes' });
    }
};

export const mostrarClientesId = async (req, res) => {
    try {
        const resultado = await obtenerClientesId(req.params.id);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el clente por ID' });
    }
};

export const añadirNuevoCliente = async (req, res) => {
    try {
        await añadirCliente(req.body);
        res.status(201).json({ mensaje: 'Se insertó cliente correctamente' });
    } catch (error) {
        console.error('ERROR SQL:', error); 
        res.status(500).json({ mensaje: 'Error al insertar cliente' });
    }
};


export const modificarCliente = async (req, res) => {
    try {
        const resultado = await actualizarCliente(req.params.id, req.body);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el cliente' });
    }
};

export const borrarCliente = async (req, res) => {
    try {
        const resultado = await eliminarCliente(req.params.id);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el cliente' });
    }
};
