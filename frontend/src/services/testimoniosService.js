// src/services/testimoniosService.js
import axios from "axios";

const API_URL = "http://localhost:3011/api/testimonios";

// Obtener todos los testimonios
export const mostrarTestimonios = async () => {
    const res = await axios.get(API_URL);
    return res.data;
};

// Obtener testimonio por ID (si decides usarlo)
export const mostrarTestimonioId = async (id) => {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
};

// Crear nuevo testimonio
export const añadirTestimonio = async (data) => {
    const res = await axios.post(API_URL, data);
    return res.data;
};

// Modificar testimonio
export const modificarTestimonio = async (id, data) => {
    const res = await axios.put(`${API_URL}/${id}`, data);
    return res.data;
};

// Eliminar testimonio
export const borrarTestimonio = async (id) => {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
};

export default {
    mostrarTestimonios,
    mostrarTestimonioId,
    añadirTestimonio,
    modificarTestimonio,
    borrarTestimonio
};
