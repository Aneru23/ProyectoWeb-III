import axios from "axios";

const API_URL = "http://localhost:3011/api/personal";

// 
export const mostrarPersonal = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// 
export const mostrarPersonalId = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const añadirPersonal = async (nuevoPersonal) => {
  const response = await axios.post(API_URL, nuevoPersonal);
  return response.data;
};


// 
export const actualizarPersonal = async (id, datosActualizados) => {
  const response = await axios.put(`${API_URL}/${id}`, datosActualizados);
  return response.data;
};

// 
export const eliminarPersonal = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export default {
  mostrarPersonal,
  mostrarPersonalId,
  añadirPersonal,
  actualizarPersonal,
  eliminarPersonal,
};