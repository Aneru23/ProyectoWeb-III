import axios from "axios";

const API_URL = "http://localhost:3011/api"; 

export const mostrarClientes = async () => {
  const response = await axios.get(`${API_URL}/clientes`);
  return response.data;
};

export const mostrarPaquetes = async () => {
  const response = await axios.get(`${API_URL}/paquetes`);
  return response.data;
};

export const crearReserva = async (reserva) => {
  const response = await axios.post(`${API_URL}/reservas`, reserva);
  return response.data;
};
