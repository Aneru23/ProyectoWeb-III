// src/services/paqueteService.js
import axios from "axios";

const API_URL = "http://localhost:3011/api/paquetes";

export const mostrarPaquetes = async () => {
    const res = await axios.get(API_URL);
    return res.data;
};

export const mostrarPaqueteId = async (id) => {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
};

export const añadirNuevoPaquete = async (data) => {
    const res = await axios.post(API_URL, data);
    return res.data;
};

export const modificarPaquete = async (id, data) => {
    const res = await axios.put(`${API_URL}/${id}`, data);
    return res.data;
};

export const  borrarPaquete = async (id) => {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
};
