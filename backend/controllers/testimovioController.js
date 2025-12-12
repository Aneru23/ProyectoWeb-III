import { obtenerTestimonio, añadirTestimonio } from "../models/Testimonio.js";

export const mostrarTestimonio = async (req, res) => {
    try{
        const resultado = await obtenerTestimonio();
        res.status(200).json(resultado);
    }catch(error){
        res.status(500).json({ mensaje: 'Error al obtener los paquetes' });
    }
};

export const añadirNuevoTestimonio = async (req, res) => {
    try{
        await añadirTestimonio(req.body);
        res.status(201).json({ mensaje: 'Se insertó el testimonio correctamente' });
    }catch (error){
        console.error('ERROR SQL:', error); 
        res.status(500).json({ mensaje: 'Error al insertar testimonio' });
    }
}
