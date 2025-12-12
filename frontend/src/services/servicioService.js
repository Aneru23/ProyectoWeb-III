// src/services/servicioService.js
import axios from "axios";

const API_URL = "http://localhost:3011/api/servicios";

export const mostrarServicios = async () => {
    const res = await axios.get(API_URL);
    return res.data;
};

export const mostrarServicioId = async (id) => {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
};

export const añadirNuevoServicio = async (data) => {
    const res = await axios.post(API_URL, data);
    return res.data;
};

export const modificarServicio = async (id, data) => {
    const res = await axios.put(`${API_URL}/${id}`, data);
    return res.data;
};

export const borrarServicio = async (id) => {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
};
