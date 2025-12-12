import axios from "axios";

const API_URL = "http://localhost:3011/api/clientes";

export const mostrarClientes = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const mostrarClientesId = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const añadirNuevoCliente = async (nuevoCliente) => {
  const response = await axios.post(API_URL, nuevoCliente);
  return response.data;
};

export const modificarCliente = async (id, datosActualizados) => {
  const response = await axios.put(`${API_URL}/${id}`, datosActualizados);
  return response.data;
};

export const borrarCliente = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export default {
  mostrarClientes,
  mostrarClientesId,
  añadirNuevoCliente,
  modificarCliente,
  borrarCliente,
};
